---
title: Moderacion Comentarios API
emoji: 🐶
colorFrom: blue
colorTo: yellow
sdk: gradio
sdk_version: 6.33.0
python_version: "3.12"
app_file: app.py
pinned: false
---

# API — Asistente de Moderación de Comentarios

Backend FastAPI que carga el modelo **GloVe Twitter + BiLSTM**
(`modelo_hate_speech_glove.keras`) y clasifica comentarios en inglés como
**Odio**, **Ofensivo** o **Neutral**.

- `POST /predecir` con `{"texto": "..."}` → etiqueta, confianza, probabilidades, acción y tokens.
- `GET /estado` → `{"estado": "ok"}`
- `/` → demo rápida con Gradio.
