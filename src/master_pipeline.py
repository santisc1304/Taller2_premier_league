import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVC
from sklearn.neural_network import MLPClassifier
import xgboost as xgb
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, mean_squared_error, confusion_matrix
from sklearn.cluster import KMeans
import os

# Configuración visual
plt.style.use('dark_background')
sns.set_palette("viridis")
os.makedirs("graphs", exist_ok=True)

# 1. Carga de Datos
print("Cargando datos...")
matches = pd.read_csv("data/matches.csv")
events = pd.read_csv("data/events.csv")
elo = pd.read_csv("data/club_elo_ratings.csv")
tactics = pd.read_csv("data/footystats_tactical_25_26.csv")

# Mapeos y diccionarios base
elo_dict = dict(zip(elo['team'], elo['elo']))
mapping_nombres = {
    'Man City': 'Manchester City',
    'Man Utd': 'Manchester United',
    'Spurs': 'Tottenham Hotspur',
    'Leicester': 'Leicester City',
    'Wolves': 'Wolverhampton Wanderers'
}

# Limpieza de carpeta de gráficas
import shutil
if os.path.exists("graphs"):
    shutil.rmtree("graphs")
os.makedirs("graphs", exist_ok=True)

# Preparación de Tactics para EDA
tactics.columns = [c.strip() for c in tactics.columns]
def calc_form_eda(val):
    if pd.isna(val) or val == "0": return 0
    return sum(3 if c.upper() == 'W' else 1 if c.upper() == 'D' else 0 for c in str(val))

tactics['form_score'] = tactics['Last'].apply(calc_form_eda)
tactics['xG_num'] = pd.to_numeric(tactics.get('xG', pd.Series(0, index=tactics.index)), errors='coerce').fillna(0)
tactics['xGA_num'] = pd.to_numeric(tactics.get('xGA', pd.Series(0, index=tactics.index)), errors='coerce').fillna(0)
tactics['xPts_num'] = pd.to_numeric(tactics.get('xPts', pd.Series(0, index=tactics.index)), errors='coerce').fillna(0)
tactics['GF_num'] = pd.to_numeric(tactics.get('GF', pd.Series(0, index=tactics.index)), errors='coerce').fillna(0)
tactics['BTTS_num'] = tactics['BTTS'].astype(str).str.replace('%', '')
tactics['BTTS_num'] = pd.to_numeric(tactics['BTTS_num'], errors='coerce').fillna(0)
if 'CS%' in tactics.columns:
    tactics['CS_num'] = tactics['CS%'].astype(str).str.replace('%', '')
elif 'CS' in tactics.columns:
    tactics['CS_num'] = tactics['CS'].astype(str).str.replace('%', '')
else:
    tactics['CS_num'] = pd.Series(0, index=tactics.index)
tactics['CS_num'] = pd.to_numeric(tactics['CS_num'], errors='coerce').fillna(0)
tactics['PPG_num'] = pd.to_numeric(tactics.get('PPG', pd.Series(0, index=tactics.index)), errors='coerce').fillna(0)

# 2. Ingeniería de Variables Orgánica (Para Modelos)
print("Calculando métricas tácticas orgánicas desde el historial de partidos...")

# Calculamos PPG y BTTS para cada equipo desde matches.csv
team_list = pd.concat([matches['home_team'], matches['away_team']]).unique()
team_metrics = []

for team in team_list:
    # Partidos de local
    h_matches = matches[matches['home_team'] == team]
    # Partidos de visitante
    a_matches = matches[matches['away_team'] == team]
    
    total_m = len(h_matches) + len(a_matches)
    if total_m == 0: continue
    
    # Puntos (H: win=3, draw=1; A: win=3, draw=1)
    pts = (h_matches['ftr'] == 'H').sum() * 3 + (h_matches['ftr'] == 'D').sum() * 1
    pts += (a_matches['ftr'] == 'A').sum() * 3 + (a_matches['ftr'] == 'D').sum() * 1
    ppg = pts / total_m
    
    # BTTS freq
    btts_count = ((h_matches['fthg'] > 0) & (h_matches['ftag'] > 0)).sum()
    btts_count += ((a_matches['fthg'] > 0) & (a_matches['ftag'] > 0)).sum()
    btts_prob = (btts_count / total_m) * 100
    
    # xG base (Promedio de goles reales como proxy robusto)
    avg_goals = (h_matches['fthg'].sum() + a_matches['ftag'].sum()) / total_m
    
    team_metrics.append({
        'Squad': team,
        'PPG_org': ppg,
        'BTTS_org': btts_prob,
        'xG_org': avg_goals
    })

df_org = pd.DataFrame(team_metrics)
ppg_dict = dict(zip(df_org['Squad'], df_org['PPG_org']))
btts_dict = dict(zip(df_org['Squad'], df_org['BTTS_org']))
xg_dict = dict(zip(df_org['Squad'], df_org['xG_org']))


# --------------- EDA (9 Gráficas) ---------------
print("Generando EDA y visualizaciones...")
# 1. Distribución de Goles Totales
matches['total_goals'] = matches['fthg'] + matches['ftag']
plt.figure(figsize=(8,5))
sns.histplot(matches['total_goals'], bins=10, kde=True, color='cyan')
plt.title("Distribución de Goles Totales por Partido")
plt.xlabel("Goles")
plt.ylabel("Frecuencia")
plt.savefig("graphs/eda_1_goles.png", bbox_inches='tight')
plt.close()

# 2. Club ELO Top
top_elo = elo.sort_values('elo', ascending=False).head(15)
plt.figure(figsize=(10,6))
sns.barplot(data=top_elo, x='elo', y='team', hue='team', legend=False, palette='magma')
plt.title("Jerarquía Mundial: Club Elo Ratings")
plt.savefig("graphs/eda_2_elo.png", bbox_inches='tight')
plt.close()

# 3. Distancia vs Probabilidad Gol
shots_eda = events[events['is_shot'] == 1].copy()
shots_eda['dist'] = np.sqrt(np.square(100 - shots_eda['x']) + np.square(50 - shots_eda['y']))
shots_eda['dist_bin'] = pd.cut(shots_eda['dist'], bins=10)
dist_prob = shots_eda.groupby('dist_bin', observed=True)['is_goal'].mean().reset_index()
dist_prob['dist_bin_str'] = dist_prob['dist_bin'].astype(str)
plt.figure(figsize=(10,5))
sns.barplot(data=dist_prob, x='dist_bin_str', y='is_goal', color='lime')
plt.title("Probabilidad de Gol según Distancia (Mts)")
plt.xticks(rotation=45)
plt.savefig("graphs/eda_3_distancia.png", bbox_inches='tight')
plt.close()

# 4. xG vs GF (Footystats)
tactics['GF_num'] = pd.to_numeric(tactics['GF'], errors='coerce').fillna(0)
plt.figure(figsize=(8,5))
sns.scatterplot(data=tactics, x='xG_num', y='GF_num', color='yellow', s=100)
plt.plot([0, tactics['GF_num'].max()], [0, tactics['GF_num'].max()], 'r--')
for i, row in tactics.iterrows():
    if row['GF_num'] > row['xG_num'] + 10 or row['xG_num'] > row['GF_num'] + 5:
        plt.text(row['xG_num'], row['GF_num'], row['Squad'], fontsize=8)
plt.title("Expected Goals (xG) vs Goles Reales A Favor")
plt.xlabel("Expected Goals (xG)")
plt.ylabel("Goles Reales")
plt.savefig("graphs/eda_4_xg_gf.png", bbox_inches='tight')
plt.close()

# 5. Relación Forma vs xPts
plt.figure(figsize=(8,5))
sns.scatterplot(data=tactics, x='form_score', y='xPts_num', color='magenta', s=100)
plt.title("Momento de Forma vs Puntos Esperados (xPts)")
plt.xlabel("Puntaje de Forma (Últimos 6)")
plt.ylabel("xPts")
plt.savefig("graphs/eda_5_form_xpts.png", bbox_inches='tight')
plt.close()

# 6. Distribución de BTTS
plt.figure(figsize=(8,5))
sns.histplot(tactics['BTTS_num'], bins=10, color='orange', kde=True)
plt.title("Distribución de Probabilidad BTTS % (Ambos Marcan)")
plt.xlabel("BTTS %")
plt.savefig("graphs/eda_6_btts.png", bbox_inches='tight')
plt.close()

# 7. NUEVA GRÁFICA: xG vs xGA (Balance)
plt.figure(figsize=(8,5))
sns.scatterplot(data=tactics, x='xG_num', y='xGA_num', color='white', s=100)
plt.plot([0, max(tactics['xG_num'])], [0, max(tactics['xGA_num'])], 'r--', alpha=0.5)
plt.title("Poder Ofensivo (xG) vs Debilidad Defensiva (xGA)")
plt.xlabel("Expected Goals Ofensivo")
plt.ylabel("Expected Goals Concedido")
plt.savefig("graphs/eda_7_xg_vs_xga.png", bbox_inches='tight')
plt.close()

# 8. NUEVA GRÁFICA: Ángulo de Disparo vs Gol Probabilidad
shots_eda['angle'] = np.arctan2(abs(50 - shots_eda['y']), 100 - shots_eda['x'])
shots_eda['angle_bin'] = pd.cut(shots_eda['angle'], bins=10)
angle_prob = shots_eda.groupby('angle_bin', observed=True)['is_goal'].mean().reset_index()
angle_prob['angle_bin_str'] = angle_prob['angle_bin'].astype(str)
plt.figure(figsize=(10,5))
sns.barplot(data=angle_prob, x='angle_bin_str', y='is_goal', color='pink')
plt.title("Probabilidad de Gol según Ángulo Trigonométrico")
plt.xticks(rotation=45)
plt.savefig("graphs/eda_8_angulo.png", bbox_inches='tight')
plt.close()

# 9. NUEVA GRÁFICA: Defensa vs Puntos (Clean Sheets vs PPG)
plt.figure(figsize=(8,5))
sns.scatterplot(data=tactics, x='CS_num', y='PPG_num', color='aqua', s=100)
plt.title("Arcos en Cero (%) vs Puntos por Partido (PPG)")
plt.xlabel("Porcentaje de Clean Sheets")
plt.ylabel("Puntos por Partido (PPG)")
plt.savefig("graphs/eda_9_cs_ppg.png", bbox_inches='tight')
plt.close()

# --- MODELO 1: Expected Goals (xG) ---
print("Entrenando Modelo 1...")
shots = events[events['is_shot'] == 1].copy()
shots['distance_to_goal'] = np.sqrt(np.square(100 - shots['x']) + np.square(50 - shots['y']))
shots['angle_to_goal'] = np.arctan2(abs(50 - shots['y']), 100 - shots['x'])
shots['team_norm'] = shots['team_name'] # No mapping needed if we use internal names
shots['team_elo'] = shots['team_norm'].map(lambda x: elo_dict.get(mapping_nombres.get(x, x), 1500))
shots['team_xG_base'] = shots['team_norm'].map(lambda x: xg_dict.get(x, 1.2))

# Calculamos Forma desde matches (último 5 para cada equipo)
def get_form(team):
    t_matches = matches[(matches['home_team'] == team) | (matches['away_team'] == team)].sort_values('id', ascending=False).head(5)
    f = 0
    for i, r in t_matches.iterrows():
        if r['home_team'] == team:
            f += 3 if r['ftr'] == 'H' else 1 if r['ftr'] == 'D' else 0
        else:
            f += 3 if r['ftr'] == 'A' else 1 if r['ftr'] == 'D' else 0
    return f

form_dict = {t: get_form(t) for t in team_list}
shots['team_form'] = shots['team_norm'].map(lambda x: form_dict.get(x, 5))

shots = shots.dropna(subset=['distance_to_goal', 'angle_to_goal', 'is_goal', 'team_elo', 'team_xG_base'])
X_xg = shots[['distance_to_goal', 'angle_to_goal', 'team_elo', 'team_xG_base', 'team_form']]
y_xg = shots['is_goal']

X_tr_x, X_te_x, y_tr_x, y_te_x = train_test_split(X_xg, y_xg, test_size=0.2, random_state=42)

from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, mean_squared_error, mean_absolute_error, r2_score, roc_auc_score, confusion_matrix
from imblearn.over_sampling import SMOTE

smote = SMOTE(random_state=42)
X_tr_x_sm, y_tr_x_sm = smote.fit_resample(X_tr_x, y_tr_x)

xg_log = LogisticRegression(max_iter=1000)
xg_log.fit(X_tr_x_sm, y_tr_x_sm)
y_p_x_log = xg_log.predict(X_te_x)
y_prob_x_log = xg_log.predict_proba(X_te_x)[:, 1]

print("\n--- MODELO 1: BASELINE LOGREG ---")
print(f"M1_LogReg_Acc:  {accuracy_score(y_te_x, y_p_x_log):.4f}")
print(f"M1_LogReg_Prec: {precision_score(y_te_x, y_p_x_log, zero_division=0):.4f}")
print(f"M1_LogReg_Rec:  {recall_score(y_te_x, y_p_x_log):.4f}")
print(f"M1_LogReg_F1:   {f1_score(y_te_x, y_p_x_log):.4f}")
print(f"M1_LogReg_AUC:  {roc_auc_score(y_te_x, y_prob_x_log):.4f}")
print(f"M1_LogReg_CM:   {confusion_matrix(y_te_x, y_p_x_log).tolist()}")
print(f"M1_LogReg COEF: {list(zip(X_xg.columns, xg_log.coef_[0]))}")

xg_rf = RandomForestClassifier(n_estimators=100, max_depth=5, class_weight='balanced', random_state=42).fit(X_tr_x, y_tr_x)
xg_xgb = xgb.XGBClassifier(scale_pos_weight=10, random_state=42).fit(X_tr_x, y_tr_x)
xg_svm = SVC(class_weight='balanced', max_iter=2000, probability=True).fit(X_tr_x, y_tr_x)
xg_mlp = MLPClassifier(hidden_layer_sizes=(50,), activation='relu', max_iter=500).fit(X_tr_x, y_tr_x)

print("\n--- MODELO 1: AVANZADOS ---")
for name, m in [('RF', xg_rf), ('XGB', xg_xgb), ('SVM', xg_svm), ('MLP', xg_mlp)]:
    yp = m.predict(X_te_x)
    yp_prob = m.predict_proba(X_te_x)[:, 1] if hasattr(m, 'predict_proba') else yp
    print(f"M1_{name} - Acc:{accuracy_score(y_te_x, yp):.4f} Prec:{precision_score(y_te_x, yp, zero_division=0):.4f} Rec:{recall_score(y_te_x, yp):.4f} F1:{f1_score(y_te_x, yp):.4f} AUC:{roc_auc_score(y_te_x, yp_prob):.4f}")

# --------------- MODELO 2: Predictor de Partidos ---------------
print("\nEntrenando Modelo 2...")
matches['home_elo'] = matches['home_team'].map(lambda x: elo_dict.get(mapping_nombres.get(x, x), 1500))
matches['away_elo'] = matches['away_team'].map(lambda x: elo_dict.get(mapping_nombres.get(x, x), 1500))
matches['home_ppg'] = matches['home_team'].map(lambda x: ppg_dict.get(x, 1.0))
matches['away_ppg'] = matches['away_team'].map(lambda x: ppg_dict.get(x, 1.0))
matches['home_btts'] = matches['home_team'].map(lambda x: btts_dict.get(x, 50))
matches['away_btts'] = matches['away_team'].map(lambda x: btts_dict.get(x, 50))

matches['tactical_dominance'] = (matches['home_ppg'] + (matches['home_elo']/1000)) - (matches['away_ppg'] + (matches['away_elo']/1000))
matches['btts_factor'] = (matches['home_btts'] + matches['away_btts']) / 2
matches['elo_diff'] = matches['home_elo'] - matches['away_elo']
matches['home_win'] = (matches['ftr'] == 'H').astype(int)
matches = matches.sort_values('id')
matches['h_roll'] = matches.groupby('home_team')['fthg'].transform(lambda x: x.shift().rolling(3, min_periods=1).mean()).fillna(0)
matches['a_roll'] = matches.groupby('away_team')['ftag'].transform(lambda x: x.shift().rolling(3, min_periods=1).mean()).fillna(0)

X_m = matches[['tactical_dominance', 'btts_factor', 'elo_diff', 'h_roll', 'a_roll']]
y_bin = matches['home_win']
y_lin = matches['total_goals']

X_tr_m, X_te_m, y_tr_bin, y_te_bin = train_test_split(X_m, y_bin, test_size=0.2, random_state=42)
_, _, y_tr_lin, y_te_lin = train_test_split(X_m, y_lin, test_size=0.2, random_state=42)

lin = LinearRegression().fit(X_tr_m, y_tr_lin)
y_p_lin = lin.predict(X_te_m)

print("\n--- MODELO 2: LINEAL GOLES TOTALES ---")
print(f"M2_Lin_RMSE: {np.sqrt(mean_squared_error(y_te_lin, y_p_lin)):.4f}")
print(f"M2_Lin_MSE:  {mean_squared_error(y_te_lin, y_p_lin):.4f}")
print(f"M2_Lin_MAE:  {mean_absolute_error(y_te_lin, y_p_lin):.4f}")
print(f"M2_Lin_R2:   {r2_score(y_te_lin, y_p_lin):.4f}")
print(f"M2_Lin COEF: {list(zip(X_m.columns, lin.coef_))}")

plt.figure(figsize=(8,5))
plt.scatter(y_te_lin, y_p_lin, alpha=0.5, color='cyan')
plt.plot([0, 10], [0, 10], 'r--')
plt.title("Regresión Lineal: Predicción vs Realidad (Goles Totales)")
plt.xlabel("Goles Reales")
plt.ylabel("Goles Predichos")
plt.savefig("graphs/m2_linear_regression.png", bbox_inches='tight')
plt.close()

from sklearn.model_selection import GridSearchCV
param_grid = {'C': [0.001, 0.01, 0.1, 1, 10], 'penalty': ['l1', 'l2'], 'solver': ['liblinear', 'saga']}
grid_search = GridSearchCV(LogisticRegression(max_iter=5000, random_state=42), param_grid, cv=5, scoring='accuracy', n_jobs=-1)
grid_search.fit(X_tr_m, y_tr_bin)
m2_log = grid_search.best_estimator_
print(f"Mejores Hiperparámetros LogReg M2: {grid_search.best_params_}")
yp_log = m2_log.predict(X_te_m)
yp_prob_log = m2_log.predict_proba(X_te_m)[:, 1]

print("\n--- MODELO 2: BASELINE LOGREG ---")
print(f"M2_Log_Acc:  {accuracy_score(y_te_bin, yp_log):.4f}")
print(f"M2_Log_Prec: {precision_score(y_te_bin, yp_log, zero_division=0):.4f}")
print(f"M2_Log_Rec:  {recall_score(y_te_bin, yp_log):.4f}")
print(f"M2_Log_F1:   {f1_score(y_te_bin, yp_log):.4f}")
print(f"M2_Log_AUC:  {roc_auc_score(y_te_bin, yp_prob_log):.4f}")
print(f"M2_Log_CM:   {confusion_matrix(y_te_bin, yp_log).tolist()}")

m2_rf = RandomForestClassifier(n_estimators=100, max_depth=4, random_state=42).fit(X_tr_m, y_tr_bin)
m2_xgb = xgb.XGBClassifier(random_state=42).fit(X_tr_m, y_tr_bin)
m2_svm = SVC(kernel='rbf', C=0.1, probability=True).fit(X_tr_m, y_tr_bin)
m2_mlp = MLPClassifier(hidden_layer_sizes=(50,), max_iter=500, random_state=42).fit(X_tr_m, y_tr_bin)

print("\n--- MODELO 2: AVANZADOS ---")
for name, m in [('RF', m2_rf), ('XGB', m2_xgb), ('SVM', m2_svm), ('MLP', m2_mlp)]:
    yp = m.predict(X_te_m)
    yp_prob = m.predict_proba(X_te_m)[:, 1] if hasattr(m, 'predict_proba') else yp
    print(f"M2_{name} - Acc:{accuracy_score(y_te_bin, yp):.4f} Prec:{precision_score(y_te_bin, yp, zero_division=0):.4f} Rec:{recall_score(y_te_bin, yp):.4f} F1:{f1_score(y_te_bin, yp):.4f} AUC:{roc_auc_score(y_te_bin, yp_prob):.4f}")

# --------------- CLUSTERS (Bonus K-Means) SOBRE CANCHAS MPLSOCCER ---------------
print("Generando Clusters sobre canchas mplsoccer con LEYENDAS...")
from mplsoccer import Pitch

def normalize_to_pitch(series, min_val=10, max_val=90):
    s_min = series.min()
    s_max = series.max()
    return min_val + (series - s_min) / (s_max - s_min) * (max_val - min_val)

# 1. PLAYERS CLUSTERS
p_events = events[events['player_name'].notna()]
player_stats = p_events.groupby('player_name').agg(avg_x=('x', 'mean'), avg_y=('y', 'mean'), total_shots=('is_shot', 'sum')).reset_index().fillna(0)
player_stats = player_stats[player_stats['total_shots'] > 5]

km_p = KMeans(n_clusters=4, random_state=42)
player_stats['cluster'] = km_p.fit_predict(player_stats[['avg_x', 'avg_y', 'total_shots']])

# Identificar etiquetas para Jugadores
centers_p = player_stats.groupby('cluster')[['avg_x', 'total_shots']].mean()
labels_p = {}
labels_p[centers_p['total_shots'].idxmax()] = "Predadores (9s)"
labels_p[centers_p['avg_x'].idxmin()] = "Zagueros"
# Playmakers: x intermedio, shots decentes
sorted_x = centers_p.sort_values('avg_x').index
labels_p[sorted_x[1]] = "Soporte"
labels_p[sorted_x[2]] = "Playmakers / Interiores"

pitch_p = Pitch(pitch_type='opta', pitch_color='#0a0a20', line_color='#00ff88', linewidth=2)
fig_p, ax_p = pitch_p.draw(figsize=(8,5))
fig_p.patch.set_facecolor('#080818')

colors_p = ['#ff3366', '#00aacc', '#e8b800', '#ffffff'] # Palette retro
for i in range(4):
    c_data = player_stats[player_stats['cluster'] == i]
    ax_p.scatter(c_data['avg_x'], c_data['avg_y'], s=c_data['total_shots']*5, 
                 c=colors_p[i], label=labels_p.get(i, f"Cluster {i}"), 
                 alpha=0.9, edgecolors='#fff', linewidth=1)

ax_p.legend(facecolor='#000', edgecolor='#00ff88', labelcolor='#fff', fontsize=8, loc='lower left')
ax_p.set_title("Clustering de Jugadores: Perfil Ofensivo", color='#e8b800', fontfamily='monospace', fontsize=12, pad=10)
fig_p.savefig("graphs/cluster_players.png", bbox_inches='tight', facecolor=fig_p.get_facecolor(), edgecolor='none')
plt.close(fig_p)

# 2. TEAMS CLUSTERS
tactics['elo'] = tactics['Squad'].map(lambda x: elo_dict.get(mapping_nombres.get(x, x), 1500))
team_cl = tactics[['Squad', 'xG_num', 'elo']].dropna()
km_t = KMeans(n_clusters=3, n_init=10, random_state=42)
team_cl['cluster'] = km_t.fit_predict(team_cl[['xG_num', 'elo']])

# Determinar índices por ELO
centers_t = team_cl.groupby('cluster')[['elo']].mean()
idx_elite = centers_t['elo'].idxmax()
idx_riesgo = centers_t['elo'].idxmin()
idx_medio = [i for i in [0,1,2] if i not in [idx_elite, idx_riesgo]][0]

# Mapeo COLOR -> CATEGORIA (según pedido: Élite=Blanco, Medio=Rojo, Riesgo=Azul)
cluster_map_t = {
    idx_elite:  {'label': 'Élite',  'color': '#ffffff'},
    idx_medio:  {'label': 'Medio',  'color': '#ff3366'}, # Rojo
    idx_riesgo: {'label': 'Riesgo', 'color': '#00aacc'}  # Azul
}

pitch_t = Pitch(pitch_type='opta', pitch_color='#0a0a20', line_color='#00aacc', linewidth=2)
fig_t, ax_t = pitch_t.draw(figsize=(8,5))
fig_t.patch.set_facecolor('#080818')

team_cl['nx'] = normalize_to_pitch(team_cl['xG_num'])
team_cl['ny'] = normalize_to_pitch(team_cl['elo'])

for i in [idx_elite, idx_medio, idx_riesgo]:
    c_data = team_cl[team_cl['cluster'] == i]
    ax_t.scatter(c_data['nx'], c_data['ny'], s=350, 
                 c=cluster_map_t[i]['color'], label=cluster_map_t[i]['label'], 
                 alpha=0.9, edgecolors='#fff', linewidths=2)

from matplotlib import patheffects

for i, row in team_cl.iterrows():
    # Offset dinámico para evitar solapamientos en zonas densas (como Riesgo)
    # Alternamos el offset vertical y añadimos un pequeño jitter horizontal
    v_offset = -3 if i % 2 == 0 else -6
    h_jitter = (i % 3 - 1) * 2 # Pequeño desplazamiento horizontal
    ax_t.text(row['nx'] + h_jitter, row['ny'] + v_offset, row['Squad'], 
              color='#fff', fontsize=6, ha='center', fontfamily='monospace', fontweight='bold',
              path_effects=[patheffects.withStroke(linewidth=1.5, foreground='#000')])

ax_t.legend(facecolor='#000', edgecolor='#00aacc', labelcolor='#fff', fontsize=8, loc='lower right')
ax_t.set_title("Jerarquía de Equipos: ELO vs Poder Táctico (xG)", color='#00aacc', fontfamily='monospace', fontsize=12, pad=10)
fig_t.savefig("graphs/cluster_teams.png", bbox_inches='tight', facecolor=fig_t.get_facecolor(), edgecolor='none')
plt.close(fig_t)

# 3. MATCHES CLUSTERS
match_cl = matches[['tactical_dominance', 'total_goals']].dropna()
km_m = KMeans(n_clusters=3, random_state=42)
match_cl['cluster'] = km_m.fit_predict(match_cl[['tactical_dominance', 'total_goals']])

centers_m = match_cl.groupby('cluster')[['tactical_dominance', 'total_goals']].mean()
idx_goles = centers_m['total_goals'].idxmax()
idx_bloque = centers_m.sort_values('total_goals').index[0]
idx_trans = [i for i in [0,1,2] if i not in [idx_goles, idx_bloque]][0]

cluster_map_m = {
    idx_goles:  {'label': 'Espectáculo/Goles', 'color': '#ffaa00'},
    idx_bloque: {'label': 'Bloque Bajo/Defensa', 'color': '#ff3366'},
    idx_trans:  {'label': 'Transición',          'color': '#00ff88'}
}

pitch_m = Pitch(pitch_type='opta', pitch_color='#0a0a20', line_color='#ff3366', linewidth=2)
fig_m, ax_m = pitch_m.draw(figsize=(8,5))
fig_m.patch.set_facecolor('#080818')

match_cl['nx'] = normalize_to_pitch(match_cl['tactical_dominance'])
match_cl['ny'] = normalize_to_pitch(match_cl['total_goals'])

for i in [idx_goles, idx_bloque, idx_trans]:
    c_data = match_cl[match_cl['cluster'] == i]
    ax_m.scatter(c_data['nx'], c_data['ny'], s=200, 
                 c=cluster_map_m[i]['color'], label=cluster_map_m[i]['label'], 
                 alpha=0.8, edgecolors='#fff')

ax_m.legend(facecolor='#000', edgecolor='#ff3366', labelcolor='#fff', fontsize=8, loc='lower right')
ax_m.set_title("Partidos: Dominio Local vs Goles Reales", color='#ff3366', fontfamily='monospace', fontsize=12, pad=10)
fig_m.savefig("graphs/cluster_matches.png", bbox_inches='tight', facecolor=fig_m.get_facecolor(), edgecolor='none')
plt.close(fig_m)

print("PROCESO DE REPORTE TERMINADO CON ÉXITO")
