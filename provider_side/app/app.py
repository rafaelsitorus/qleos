from flask import Flask, request, jsonify
import torch

app = Flask(__name__)

# Cek ketersediaan GPU saat aplikasi dimulai
device = 'cuda' if torch.cuda.is_available() else 'cpu'
print(f"Device being used: {device}")

@app.route('/status', methods=['GET'])
def get_status():
    return jsonify({'status': 'ready', 'device': device})

@app.route('/task', methods=['POST'])
def process_task():
    try:
        # Asumsikan task_data berisi skrip atau perintah
        task_data = request.json
        script = task_data.get('script')
        
        # Jalankan skrip Python yang diterima
        # Ini hanya contoh sederhana. Logika sebenarnya akan lebih kompleks.
        if device == 'cuda':
            exec(script)
            return jsonify({'status': 'completed', 'message': 'Task processed on GPU'})
        else:
            return jsonify({'status': 'error', 'message': 'GPU not available for task'})

    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)