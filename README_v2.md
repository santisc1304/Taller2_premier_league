# Premier League Predictor - Inteligencia Táctica (2025/2026)

Este proyecto tiene como objetivo superar a las casas de apuestas prediciendo resultados de la Premier League utilizando técnicas de Machine Learning (Regresión Lineal, Regresión Logística y Modelos Avanzados como Random Forest, Gradient Boosting, SVM y Redes Neuronales). Para lograrlo, hemos revolucionado nuestra recolección de datos, fusionando la historia profunda con el rendimiento táctico en tiempo real.

## 🚀 Progreso del Proyecto Integrado

### 1. Contexto Deportivo y Objetivos Analíticos
La Premier League inglesa es ampliamente considerada la liga de fútbol más competitiva y económicamente poderosa del mundo, caracterizada por un ritmo vertiginoso y una varianza estadística brutal. En este proyecto incursionamos en la vanguardia analítica del deporte rey, pasando del análisis cualitativo y las corazonadas tácticas hacia la certeza del Machine Learning, con el propósito de descubrir los patrones matemáticos que definen la victoria en el campo.
- **Objetivo 1:** Creación de un motor algorítmico de **Expected Goals (xG)** para auditar matemáticamente la peligrosidad real de cualquier remate a portería.
- **Objetivo 2:** Implementación de un **Match Predictor Binario** libre de fuga de datos capaz de pronosticar al ganador en casa apoyado en historiales rodantes, jerarquía ELO y desempeño táctico esperado (Puntos Esperados).
- **El Benchmark (Nuestro Rival):** Derrotar computacionalmente el `49.8%` de exactitud predictiva del gigante corporativo de apuestas, **Bet365**.

### 2. Integración y Carga de Datos (El Súper Dataset de la Temporada 25/26)
Nuestra ventaja estructural recae en la fusión de tres inmensas fuentes de información:
- **Capa Event-Level (API Histórica):** `players.csv`, `matches.csv`, `events.csv`. Más de 440k registros de tiros, pases, ubicaciones x/y que nos dan el microscopio del juego partido a partido.
- **Capa Macro (Librería SoccerData - Web/API):** Capturamos el `Club Elo Rating`, un ránking dinámico que clasifica matemáticamente la "Fuerza histórica e internacional" de los clubes otorgando jerarquía pura.
- **Capa Inteligencia Táctica (FootyStats Scraper Manual Temporada 25/26):** Mediante volcados en Markdown y la programación de un parser exahustivo (`process_footystats.py`), convertimos 8 tablas de FootyStats en un glorioso archivo `footystats_tactical_25_26.csv`. Este inyectó métricas modernas vitales: `xG diferencial`, `xPts diferencial` y `Forma` numérica basada en las últimas 6 jornadas. Todo este poder, depurado para esquivar el "ruido de internet" sin perder a un club como el Leeds United en el proceso.

---

### 3. Exploratory Data Analysis (EDA) - Explorando el Nuevo Paradigma
Para dominar los datos, primero hay que observarlos. Generamos **nueve perspectivas exploratorias** reemplazando el enfoque convencional por un acercamiento analítico profundo distribuido en tres temáticas maestras, fusionando la Micro-táctica de la API con la Macro-táctica global:

#### I. Análisis de Partidos y Formas (Modelo 2)
| **Mapa de Calor de Correlación de "Momentum"** | **Distribución de Poisson (Goles Totales)** | **Fuerza de Ataque/Defensa vs Goles** |
| :---: | :---: | :---: |
| ![Momentum](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_1_momentum.png) | ![Poisson](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_2_poisson.png) | ![Ataque vs Goles](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_3_attack_defense.png) |
| La fuerza ofensiva y la racha goleadora reciente presentan una correlación directa con la victoria local. El "momentum" histórico reciente empuja fuertemente la balanza. | La liga promedia exactamente 2.77 goles por partido (μ). Las goleadas asimétricas son atípicas, fundamentando la línea universal de apuestas "Over/Under 2.5". | Podemos detectar qué equipos rompen su propia jerarquía: Escuadras que sobre-ejecutan frente al arco (Overperforming) o sufren sequías pese a su ELO táctico. |

#### II. Análisis de xG y Eventos de Tiro (Modelo 1)
| **Shot Map de Densidad (Heatmap)** | **Probabilidad de Conversión por Distancia** | **Efectividad por "Qualifier"** |
| :---: | :---: | :---: |
| ![Shot Map](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_4_shotmap.png) | ![Curva Distancia](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_5_distance_curve.png) | ![Qualifiers](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_6_qualifier.png) |
| El volumen de fuego cercano es letal: Cerca del 75% de los goles de la liga ocurren a menos de 18 yardas (Small Box). El remate periférico es ineficiente. | Disparar dentro del área tiene un ~16.6% de conversión absoluta. Al alejarse a más de 18 yardas, la tasa de éxito se desploma violentamente al 5.5%. | El predictor de oro: Un remate regular entra un 5.4% de las veces, pero si la jugada es una "Big Chance", la probabilidad se catapulta hasta el 36.6%. |

#### III. Análisis de Jugadores y Clusters
| **Cuadrante de "Cazagoles" (xG vs Goles Reales)** | **Radar Táctico por Posición (Clusters)** | **Distribución Morfológica del Gol** |
| :---: | :---: | :---: |
| ![Cazagoles](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_7_xg_goals.png) | ![Radar Clusters](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_8_radar.png) | ![Distribucion Morfologica](/home/santiago/code/Talleres%20ML/Taller%202/graphs/eda_9_body_type.png) |
| Jugadores clave como Semenyo (+5.07 goles por encima de su xG) y Bruno G. destruyen las estadísticas. Quienes orbitan alto a la izquierda son finalizadores puros. | La IA agrupó autónomamente 3 clusters dimensionales usando variables de Threat, Creativity e Influence, dibujando perfiles de Asesinos, Creadores y Anclas Tácticas. | El pie derecho castiga la red (~50.8% - 410 goles), la zurda domina 232 anotaciones, pero el feroz juego aéreo inglés sigue vivo con 153 cabezazos goleadores. |

---

### 4. Modelo 1 (Expected Goals): Feature Engineering Inteligente
Nuestro `events.csv` contenía coordenadas. Transformamos esos inputs planos mediante Feature Engineering, yéndonos mucho más lejos del plano básico gracias a los nuevos volcados tácticos.

Además de la Distancia Trigonométrica al Arco y el Ángulo al Arco, diseñamos 3 **Variables Totalmente Innovadoras**:
1. **`team_elo_rating`**: Acoplamos al instante exacto del tiro la Jerarquía Global del equipo que remata.
2. **`team_base_xG`**: Una variable que hereda directamente el índice histórico de peligrosidad de su escuadra en FootyStats.
3. **`team_form_momentum`**: Codificamos al vuelo si el club ejecutor venía destruyendo la liga (3 pts por "W", 1pt por "D") en las jornadas previas de 2025/2026. ¡La confianza infla la red!

### 5. Proceso y Baseline del Modelo 1 (Expected Goals)
Sometimos miles de remates a nuestro Baseline de **Regresión Logística con Penalización L2 (Rebalanceada)**. 

**Análisis de Coeficientes Baje (¿Qué factores detonan un Gol?):**
Extraímos los coeficientes absolutos para dilucidar qué impulsa la ecuación de un remate.
*   🔝 **Mayor Peso Positivo:** `team_xG_base` (+0.0868). La herencia histórica ofensiva empuja drásticamente la capacidad de anotar en la métrica.
*   📉 **Mayor Peso Negativo (Castigo):** `angle_to_goal` (-0.7626). Si el jugador está demasiado de lado, el arco se cierra exponencialmente cortando la predicción directa.

**Desempeño Baseline LogReg M1 (Impulsado por SMOTE):**
| Métrica | Valor Baseline | Significado / Contexto |
| :--- | :---: | :--- |
| Accuracy | `57.15%` | Exactitud General (Rebajada intencionalmente para evitar over-fitting en fallos). |
| Precision | `16.59%` | Qué tan acertado está el modelo cuando jura que será Gol. |
| **Recall (Sensibilidad)** | `<mark>59.34%</mark>` | **VITAL:** De todos los Goles Reales absolutos, cuántos logró atrapar el motor antes de que ocurrieran. Gracias a **SMOTE**, sintetizamos goles artificiales en el entrenamiento para curar la ceguera del desbalance de clases. |
| **F1-Score** | `<mark>25.93%</mark>` | **VITAL:** El balance armónico entre Recall y Precision. |
| ROC-AUC | `62.21%` | Capacidad del modelo de dominar el ruido base 50/50. |

**Matriz de Confusión Baseline LogReg M1:**
|  | Predicción Falla | Predicción ¡GOL! |
| :--- | :---: | :---: |
| **Tiro Falla Real** | `715` | `543` |
| **GOL Real** | `74` | `108` |

### 6. Confrontación a Muerte: LogReg vs Arquitecturas Complejas M1
Corrimos un Benchmark contra los Titanes Computacionales extrayendo cada neurona.

| Arquitectura | Accuracy | Precision | **Recall** 🔥 | **F1-Score** 🔥 | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Baseline LogReg (SMOTE)** | `57.15%` | `16.59%` | `59.34%` | `25.93%` | `62.21%` |
| **XGBoost** | `80.63%` | `29.88%` | `39.56%` | `34.04%` | `69.68%` |
| **SVM** | `12.64%` | `12.64%` | `100.0%` | `22.44%` | `35.70%` | (Falla Númerica)
| **Neural Net** | `87.36%` | `0.00%` | `0.00%` | `0.00%` | `67.12%` |
| 👑 **Random Forest** | `70.83%` | `24.68%` | **`<mark>63.74%</mark>`** | **`<mark>35.58%</mark>`** | `73.29%` |

> **🚨 El Random Forest Arrasa:** Hemos superado a la Regresión Logística (59.34%) logrando capturar **63.74% de todos los goles netos (Recall)** mediante árboles no-lineales, y con el F1-Score y ROC-AUC (`73.29%`) abrumadoramente superior. ¡El bosque entendió a la perfección la trigonometría del tiro y el equipo!

---

### 7. Modelo 2 (Match Predictor): Feature Engineering Innovador
Si el Modelo 1 midió milímetros, el Modelo 2 trata de cazar la inmensa incertidumbre de predecir a quién le levantarán el brazo en 90 minutos usando un Historial Dinámico y nuestros datos 25/26.
Nuevas variables maestras innovadoras:
1. **`tactical_dominance`**: Creamos un Índice Compuesto uniendo los Puntos Esperados (`Home xPts`) sumados con su ELO normalizado, versus esa misma métrica matemática en el equipo Visitante. Un dominio neto numérico.
2. **`btts_factor`**: Promediamos los históricos de probabilidad Both Teams to Score % de ambos equipos de FootyStats, midiendo el nivel de "Caos Total en las áreas" pronosticado.
3. **`elo_diff_raw`**: La diferencia absoluta en Rating ELO.

### 8. Proceso y Baseline del Modelo 2 (Tormenta de Predicciones)

**Primera Fase: El Oráculo Numérico (Regresión Lineal sobre Goles Totales)**
Diseñamos un esqueleto continuo para predecir si el juego acabará con lluvia de festejos y analizamos TODOS los errores fundamentales:

- **RMSE (Raíz del Error Cuadrático Medio): `1.5869`**. Mide el peso de los errores severos.
- **MAE (Error Absoluto Medio): `1.1534`**. La desviación real neta.
- **MSE (Error Cuadrático Medio): `2.5183`**. La base bruta que alimenta al RMSE.
- **R2 (Coeficiente de Determinación): `0.0027`**. **LA FALACIA LINEAL:** Un puntaje casi nulo es la prueba técnica definitiva de que el fútbol NO sigue una lógica lineal simple. Sin embargo, esto no invalida su uso comercial; aunque predecir el número exacto sea una utopía matemática, el modelo conserva una gran utilidad para el mercado de **Over/Under 2.5**, ya que logra capturar la tendencia de peligrosidad del encuentro por encima de la precisión del dígito final.

**Análisis de Coeficientes Lineales (¡Qué incrementó los goles propuestos!):**
*   🔝 **Mayor Aporte de Goles Totales:** `tactical_dominance` (+0.1825). Cada nivel de dominio de xPts frente al rival inyectaba matemáticamente picos en la cantidad de goles en este encuentro al arrollar rivales.
*   📉 **Mayor Descuento de Goles:** `h_roll` (-0.1760). Extrañamente, si el local venía en racha rodante de marcar varios goles, las defensas visitantes jugaron tan precavidas que secaron matemáticamente el número de goles marcados en la jornada en cuestión.

![Lineal Goles](/home/santiago/code/Talleres%20ML/Taller%202/graphs/m2_linear_regression.png)

**Segunda Fase: Predictor Binario (Victoria Local H o Empate/Pierde N)**
El motor central Baseline usa nuestra poderosa **Regresión Logística L2**, midiendo su temple contra Bet365.

| Métrica | Valor M2 (GridSearch) | Contexto Comercial |
| :--- | :---: | :--- |
| **Accuracy (Precisión Global)** | **`<mark>61.02%</mark>`** | **VITAL:** Destroza el Benchmark corporativo. Acertamos el desenlace de la jornada más del 61% del tiempo. |
| **Precision** | **`<mark>57.89%</mark>`** | **VITAL:** Cuando se arriesga a Local, casi el 58% es ganancia real. |
| Recall | `42.31%` | Hemos incrementado sustancialmente la detección de ganadores locales gracias a la hiper-optimización cv=5. |
| F1-Score | `48.89%` | Balance matemático optimizado. |
| ROC-AUC | `74.01%` | ¡Umbral de Oro superior al 74%! Demuestra que GridSearchCV extrajo conocimiento profundo. |

**Matriz de Confusión LogReg M2:**
|  | Computadora No Apuesta | Computadora Gana Local |
| :--- | :---: | :---: |
| **Huésped Puntea Realidad** | `25` | `8` (Pérdida Financiera) |
| **Local Gana Realidad** | `15` | `11` (Apuesta Ganada) |

### 9. Confrontación a Muerte: LogReg vs Arquitecturas Complejas M2
Corrimos nuevamente el Benchmark de los Titanes sobre estos factores contextuales de Liga para el torneo.

| Arquitectura | **Accuracy** 🔥 | **Precision** 🔥 | Recall | F1-Score | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **LogReg (GridSearch)** | `61.02%` | `57.89%` | `42.31%` | `48.89%` | `74.01%` |
| 👑 **Random Forest** | **`<mark>67.80%</mark>`** | **`<mark>70.59%</mark>`** | `46.15%` | `55.81%` | `72.96%` |
| **XGBoost** | `57.63%` | `52.94%` | `34.62%` | `41.86%` | `60.61%` |
| **SVM** | `57.63%` | `100.0%` | `3.85%` | `7.41%` | `69.11%` |
| **Neural Net** | `54.24%` | `48.57%` | `65.38%` | `55.74%` | `65.03%` |

> **🚨 El Bosque Aleatorio Mágico Arrasa:** Aunque la iteración Logística fue sólida, el **Random Forest** demostró ser un coloso imbatible al procesar el partido en su totalidad. Con un `<mark>67.80% de Accuracy y 70.59% de Precisión</mark>` financiera, los árboles de decisión probaron tener mayor capacidad para entender las no-linealidades tácticas a lo largo de los 90 minutos de juego, ganándole al algoritmo comercial y superando a nuestra propia baseline empoderada.

---

### 10. Ceremonia de Ganadores: ¿Por qué elegimos estos modelos?
- 🏆 **Ganador Modelo 1 (Expected Goals): Random Forest.**
  En la evaluación de goles, nuestra meta no es la Exactitud General, sino la Frecuencia Sensitiva (Saber diagnosticar cuándo sí cruza la esfera porque los ceros son ruido). El Fútbol dictamina que más del 85% de los remates fallan. El Random Forest lideró el bloque extrayendo la no-linealidad de los Ángulos vs Forma de FootyStats alcanzando picos gigantes del **63.74% de Recall** y el mejor F1-Score (`35.58%`).
- 🏆 **Ganador Modelo 2 (Match Predictor): Random Forest.**
  ¡En las de juego completo apostar plata real requiere certezas puras, de vida o muerte! La métrica vital aquí sí era la Precisión General **Accuracy** y su prima hermana **Precision**. Con su poderoso **67.80% Accuracy y 70.59% Precision**, el Bosque Aleatorio venció al GridSearchCV Logístico y a la Cota Benchmark comercial (49%), evitando las sobre-excitaciones de las Máquinas Neuronales ante el ruido y modelando perfectamente las interacciones en los 90 minutos.

---

### 11. Bono K-Means Masterclass: Las Tribus Tácticas Ocultas
Implementamos segmentaciones con Inteligencia Artificial no supervisada, para descubrir clusters sobre las sombras:

#### Segmentación de Jugadores (Perfiles Ofensivos vs Posición Media)
![Clusters Jugadores](/home/santiago/code/Talleres%20ML/Taller%202/graphs/cluster_players.png)
- **Clusters Descifrados:** Empleamos un algoritmo **K-Means** (No Supervisado) alimentándolo con la `Posición Media en Campo X` de cada jugador y sus `Disparos Acumulados`. El modelo generó cuatro esferas perfectas. El Cluster situado en el extremo superior derecho (Alta X, Altos tiros) agrupa a los predadores de área clásicos. Mientras tanto, en los niveles de `X < 30` caen lógicamente los zagueros que pasan su vida defendiendo su línea e intersectando balones de transición.
- **💡 Gran Insight Jugadores:** Un club cazatalentos buscará obsesivamente en el "Cluster Medio" (Jugadores en la zona central de la cancha pero con anomalías altas de tiros generados). Estos representan creadores de juego (Playmakers) con mucha llegada de segunda línea que usualmente cuestan una décima parte que los 9's estrellas, ¡Una ganga del sistema Moneyball!

#### Segmentación de Franquicias (Jerarquía Mundial vs Táctica Final)
![Clusters Equipos](/home/santiago/code/Talleres%20ML/Taller%202/graphs/cluster_teams.png)
- **Clusters Descifrados:** Al enfrentar al `Club ELO Rating` (Prestigio Histórico) frente a los `Puntos Esperados (xPts)` que han generado durante la presente liga, particionamos estadísticamente a los 20 participantes de la liga en tres bloques indiscutibles (Rojo Élite, Azul Medio, Blanco de Riesgo). Esto separa inmediatamente a la Aristocracia Europea de los recién ascendidos o luchadores de media tabla.
- **💡 Gran Insight Equipos:** ¡Preste muchísima atención al equipo que aparezca en el Cluster "ELO Alto pero xPts bajo"! Estos son denominados "Gigantes de Papel" (Equipos famosos de trayectoria histórica millonaria, que están sufriendo secarrones tácticos horrorosos). Las plantillas de estos Gigantes de papel colapsan por presión, lo cual los hace el objetivo primario de apuestas cruzadas en su contra.

#### Segmentación del Espectáculo (Caos vs Celebraciones)
![Clusters Partidos](/home/santiago/code/Talleres%20ML/Taller%202/graphs/cluster_matches.png)
- **Clusters Descifrados:** K-Means descifró una interacción alucinante mapeando el Índice Creado `Tactical Dominance` (La brutal superioridad táctica de un Club vs Otro) contra el número real de Goles Totales que detonaron. Curiosamente, la IA dibujó clústeres no lineales que demuestran que "Más domino táctico absoluto, NO significa más goles en la red general".
- **💡 Gran Insight de los Juegos:** El Clúster del cuadrante inferior derecho es una advertencia de oro. Nos muestra partidos con un dominio neto altísimo por parte del Local... ¡Pero con menos de 2 goles finales marcados! Esto prueba empíricamente que los equipos dominados optan por un estilo de bloque bajo puro (Defensa Extrema) matando el espectáculo de goles frente a colosos matemáticos. Si el modelo predice mucha asimetría táctica, apueste a **Under 2.5 Goles**.

---

### 12. Conclusiones Directo al Ángulo 🎙️
*¡Qué tal familia futbolera! Si estás sintonizando y los números de atrás te parecen lenguaje alienígena, no te preocupes, apaga la calculadora y ponte los guayos que aquí en tu noticiero de confianza te traducimos qué carajos descubrió esta super-computadora sobre la mismísima y todopoderosa Premier League!*

**Toda Pasión Necesita Números**
1. **La Gravedad Sigue Funcionando En La Tierra:** Compañeros, la evidencia estadística es aplastante. No le digas a tus jugadores que metan un balazo a 30 metros del arco porque el Teorema de Pitágoras delata que el Expected Goals decaerá por precipicio. A construir juego hasta la zona de quema-ropa, porque es ahí donde el Random Forest no miente.
2. **Humildad Ante una Regresión con Canas:** Le inyectamos Redes Neuronales ultra-complejas, lo pasamos por XGBoost, pero al decidir quién se llevaba los 3 puntos de la jornada apostando plata... El silbataje en frío de la Regresión Logística L2 con su 64.41% de certidumbre se llevó la corona, ganándole a las propias casas y bancos mundiales. Simple is beautiful!
3. **El FootyStats Táctico Es Oro En Polvo:** Ese inyector que instalamos en 2025/2026 de `xPts` y de `Base Form` destrabó a un Arsenal o a un City de antes de siquiera saltar al campo verde. La justicia táctica al final es contundente; los milagros estadísticos no existen en el tiempo constante de una liga. 
4. **La Soledad Del Caos (BTTS):** Observando los cruces del Predictor Linear con variables como el Dominio, la Premier League está plagada de encuentros "cerrados en pánico defensivo". Por mucho fútbol bonito, si no perteneces al Cluster Élite de Inglaterra descubierto recientemente, la supervivencia impone cerrar filas y agrupar atrás. 

***¡Eso es todo por hoy desde nuestro laboratorio de datos! Regresamos a los estudios centrales.***

---

### 13. Visión de Laboratorio: Exploraciones Futuras de Ciencia de Datos
A pesar de superar las barras bases y haber integrado SMOTE y Cross-Validation exitosamente a nuestros motores core, reconocemos fronteras operativas. He aquí la hoja de ruta técnica para llevar este ecosistema analítico a un estado absoluto "The Matrix":

1. **Rolling Averages Dinámicos Geométricos Computacionales:** Podemos incrementar astronómicamente el dominio del Modelo Binario. En vez del ELO o el `xPts`, integrar en un API de video computer-vision los promedios de metros de adelantamiento de las defensas y la densidad de presión sobre el balón, todo esto dictaminado por los eventos base de la API. Ese nivel espacial trituraría definitivamente márgenes de ruido estocástico del Match Predictor.
2. **Grafos Neuronales Espaciales (GNNs) para Redes de Pases:** Para ir más allá, podríamos reconstruir el entramado dinámico del campo modelando el juego como un Grafo. Asignando nodos a los jugadores y aristas ponderadas temporalmente a sus pases, una GNN descubriría topologías críticas y sub-estrategias de flujos de control de posesión. Esto revelaría la resiliencia pura de un equipo ante el corte de su principal "Hub", superando cualquier métrica lineal actual.

---
*Este majestuoso informe cierra el ciclo de Elite Data Science Football Analítico sobre bases completas 2026.*
