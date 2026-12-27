FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# todo_data is a Docker named volume.
# /app/data is the directory inside the backend container where that volume is mounted.
#SQLite will store the database file there.
#-p = create parent directories if needed, and don't throw an error if the directory already exists.

RUN mkdir -p /app/data

EXPOSE 8080

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
