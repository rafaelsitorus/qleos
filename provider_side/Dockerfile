# Gunakan image dasar Python
FROM python:3.9-slim

# Tetapkan direktori kerja
WORKDIR /app

# Salin berkas requirements.txt
COPY ./app/requirements.txt .

# Instal dependensi Python
RUN pip install --no-cache-dir -r requirements.txt

# Salin kode aplikasi
COPY ./app .

# Tentukan perintah default
CMD ["python", "app.py"]