# HireReady — AI Mock Interview (Frontend + Flask Backend)

This workspace contains a single-file frontend `mockinterview.html` and a minimal Flask backend `server.py` that proxies requests to OpenAI to provide a real AI interviewer experience.

Files added:
- `mockinterview.html` — frontend (HTML/CSS/JS) providing UI, avatar, TTS, SpeechRecognition, timer, progress, transcript, evaluation dashboard.
- `server.py` — Flask backend. Exposes `POST /api/message` to get next question, analyze answers, and evaluate final performance via OpenAI ChatCompletion.
- `requirements.txt` — Python dependencies.

Quick start (local):

1. Create a Python virtual environment and install:

```powershell
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

2. Set your OpenAI API key (Windows PowerShell):

```powershell
$env:OPENAI_API_KEY = "sk-..."
```

3. Run the server:

```powershell
python server.py
```

4. Open `mockinterview.html` in a Chromium-based browser (Chrome or Edge) and start the interview. For cross-origin fetch to `localhost:5000` when serving file://, run a simple static server or open via `http://localhost` dev server.

Notes:
- This is a minimal demo. Do not expose `OPENAI_API_KEY` publicly.
- For production, host the backend securely, add CORS, authentication, and rate limiting.
- The backend uses `gpt-3.5-turbo` by default; set `OPENAI_MODEL` environment variable to change.

If you want, I can:
- Add CORS headers and run instructions to serve static files via Flask.
- Improve the avatar with a Lottie animation and add voice model audio playback.
- Add per-answer spoken AI feedback or a downloadable transcript.
