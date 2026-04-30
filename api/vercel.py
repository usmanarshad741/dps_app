from backend.app.main import app

# Vercel requires a named export 'app'
app = app

# For compatibility
handler = app