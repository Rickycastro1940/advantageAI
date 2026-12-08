FROM python:3.12-slim
WORKDIR /demo
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY bus.py worker.py run.py ./
CMD ["python", "run.py"]
