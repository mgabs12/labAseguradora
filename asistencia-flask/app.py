from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

POLIZAS_URL = 'http://localhost:5000'  # donde corre Express
ASISTENCIAS = []  # log en memoria

@app.route('/asistencia/<poliza_id>', methods=['GET'])
def pedir_asistencia(poliza_id):
    try:
        r = requests.get(f'{POLIZAS_URL}/polizas/{poliza_id}', timeout=3)
    except requests.exceptions.RequestException:
        return jsonify({'ok': False, 'error': 'No se pudo contactar el servicio de pólizas'}), 503

    if r.status_code == 200:
        pol = r.json()
        registro = {'poliza': pol['id'], 'titular': pol['titular']}
        ASISTENCIAS.append(registro)
        return jsonify({
            'ok': True,
            'message': f'Asistencia brindada al titular {pol["titular"]}',
            'poliza': pol
        }), 200
    elif r.status_code == 404:
        return jsonify({'ok': False, 'error': 'Póliza no existe. No se puede brindar asistencia'}), 404
    else:
        return jsonify({'ok': False, 'error': 'Error inesperado en servicio de pólizas'}), 500

@app.route('/asistencias', methods=['GET'])
def listar_asistencias():
    return jsonify(ASISTENCIAS)

if __name__ == '__main__':
    app.run(port=5001, debug=True)