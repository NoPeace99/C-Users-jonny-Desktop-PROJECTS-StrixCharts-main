FROM python:3.13-slim

WORKDIR /app

# Install Python dependencies first for layer caching
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend and pre-built frontend (web/)
COPY server ./server
COPY web ./web
COPY README.md ./README.md

# Persistent cache directory for downloaded Binance archives & live data
RUN mkdir -p /app/data
VOLUME ["/app/data"]

ENV HOST=0.0.0.0
ENV PORT=8765

EXPOSE 8765

CMD ["sh", "-c", "uvicorn server.app:app --host ${HOST} --port ${PORT}"]
