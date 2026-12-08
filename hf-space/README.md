---
title: Moderacion Comentarios API
emoji: 🐶
colorFrom: blue
colorTo: yellow
sdk: gradio
sdk_version: 6.33.0
python_version: "3.11"
app_file: app.py
pinned: false
---

# API — Asistente de Moderación de Comentarios

Backend FastAPI que carga el modelo **GloVe Twitter + BiLSTM**
(`modelo_hate_speech_glove.keras`) y clasifica comentarios en inglés como
**Odio**, **Ofensivo** o **Neutral**.

- `GET /` → `{"estado": "ok"}`
- `POST /predecir` con `{"texto": "..."}` → etiqueta, confianza, probabilidades, acción y tokens.
- `/docs` → documentación interactiva de la API.
- `/demo` → demo rápida con Gradio.
