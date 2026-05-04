from fastapi import FastAPI
from backend.app.routes import product_routes

app = FastAPI()

# include routes
app.include_router(product_routes.router)

# Vercel handler
def handler(request, response):
    return app