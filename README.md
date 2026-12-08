# Asistente de Moderación de Comentarios

Aplicación web para probar un modelo de detección de discurso de odio
(**GloVe Twitter + BiLSTM**, entrenado en Google Colab). Clasifica comentarios
**en inglés** en tres clases: **Odio**, **Ofensivo** o **Neutral**.

> IS056B — Ingeniería del Conocimiento · UNCP 2026-II

```
texto/
├── backend/    FastAPI + TensorFlow (carga el modelo .keras y expone /predecir)
└── frontend/   React + Vite + Tailwind CSS
```

## Requisitos

- **Python 3.12** (TensorFlow 2.19 no es compatible con Python 3.13 ni 3.14)
- **Node.js 20+** y npm

## Instalación (solo la primera vez)

En PowerShell, desde la carpeta `texto`:

```powershell
# Backend
cd backend
py -3.12 -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cd ..

# Frontend
cd frontend
npm install
copy .env.example .env
cd ..
```

> Si PowerShell bloquea `activate`, ejecuta una vez:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Ejecutar (dos terminales)

**Terminal 1: backend**

```powershell
cd backend
.venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

Espera a ver `Application startup complete.` (cargar TensorFlow tarda unos segundos).

**Terminal 2: frontend**

```powershell
cd frontend
npm run dev
```

Abre **http://localhost:5173** en el navegador.

## API

| Método | Ruta        | Descripción                                   |
| ------ | ----------- | --------------------------------------------- |
| GET    | `/`         | Estado: `{"estado": "ok"}`                    |
| POST   | `/predecir` | Body `{"texto": "..."}` → predicción completa |

Ejemplo:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8000/predecir `
  -ContentType "application/json" -Body '{"texto": "shut up you stupid idiot"}'
```

Respuesta:

```json
{
  "etiqueta": "Odio",
  "confianza": 0.72,
  "probabilidades": { "Odio": 0.72, "Ofensivo": 0.273, "Neutral": 0.007 },
  "accion": "Eliminar y escalar: el comentario ataca a un grupo. Revisar la cuenta del autor.",
  "tokens": ["shut", "up", "you", "stupid", "idiot"],
  "tokens_sin_glove": []
}
```

Un texto vacío devuelve `400`. La documentación interactiva está en http://localhost:8000/docs.

## Configuración

- `frontend/.env` → `VITE_API_URL=http://localhost:8000` (cámbiala por la URL
  del backend desplegado cuando lo publiques).
- `tokens_sin_glove`: si `vocabulario.json` incluye la lista `en_glove`, se usan
  esas palabras; si no, se marcan los tokens que no están en el vocabulario
  (los que el modelo trata como `<OOV>`).

## Despliegue

**Backend → Hugging Face Spaces (SDK Gradio, gratis)**

1. Crea un Space con SDK **Gradio** (plantilla en blanco, CPU basic gratis).
2. Sube estos 6 archivos (desde la web: *Files → Upload files*):
   - de `hf-space/`: `app.py`, `requirements.txt`, `README.md`
   - de `backend/`: `main.py`, `modelo_hate_speech_glove.keras`, `vocabulario.json`
3. `app.py` deja que Gradio levante el servidor (demo en `/`) y le agrega las rutas
   `POST /predecir` y `GET /estado` de `main.py`.
   La URL queda como `https://USUARIO-NOMBRESPACE.hf.space`.

Si tu cuenta tiene acceso al SDK **Docker**, también puedes usar `backend/Dockerfile`.

**Frontend → Vercel**

Importa el repositorio, elige *Import single project* en `frontend` (preset Vite) y
define la variable `VITE_API_URL` con la URL del Space.

## Nota

El modelo sirve para **priorizar la revisión humana, no para reemplazarla**.
