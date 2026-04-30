from backend.app.main import app

# Vercel required export - MUST be named 'app'
app = app

# This is for Vercel serverless functions
handler = app