# Premier League Predictor - Inteligencia Táctica (2025/2026)

# TALLER 2 — MACHINE LEARNING I: PREMIER LEAGUE DASHBOARD

### INTEGRANTES:

* **Santiago Sandoval**
* **Miguel Moreno**

### URL DEL DASHBOARD:

https://taller2-premier-league-jawm.vercel.app

\---

## 1\. Approach \& Features

Este proyecto integra un ecosistema analítico de 16-bits para la Premier League, utilizando técnicas avanzadas de Machine Learning para auditar la peligrosidad del juego y predecir resultados con mayor precisión que las casas de apuestas tradicionales.

**Features Principales:**

* **xG Engine (Modelo 1):** Regresión Logística balanceada que evalúa la probabilidad de gol basada en geometría espacial (distancia/ángulo).
* **Match Predictor (Modelo 2):** Algoritmo binario basado en ELO Ratings y Momentum (xPts) para predecir victorias locales.
* **Formation Clusters:** Segmentación K-Means de jugadores y equipos según su perfil táctico.
* **Dashboard Retro:** Interfaz Sega Genesis de alta fidelidad con motores de scroll lateral interactivos.

\---

## 2\. Instrucciones de Ejecución

Para replicar el análisis y los modelos:

1. Instalar dependencias: `pip install -r requirements.txt`
2. Ejecutar el script de generación de gráficas y modelos: `python master\\\_pipeline.py`
3. Los notebooks `.ipynb` contienen el proceso detallado de limpieza, EDA y entrenamiento experimental.

