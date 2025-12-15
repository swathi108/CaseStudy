from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

LEADS = []

# ---------- API ----------
@app.route('/api/leads', methods=['GET'])
def get_leads():
    return jsonify(LEADS)

@app.route('/api/leads', methods=['POST'])
def add_lead():
    data = request.json
    LEADS.append(data)
    return jsonify({'message': 'Lead added'})

@app.route('/api/leads/<int:index>', methods=['PUT'])
def update_lead(index):
    if 0 <= index < len(LEADS):
        LEADS[index].update(request.json)
        return jsonify({'message': 'Lead updated'})
    return jsonify({'error': 'Invalid index'}), 400

@app.route('/api/leads/<int:index>', methods=['DELETE'])
def delete_lead(index):
    if 0 <= index < len(LEADS):
        LEADS.pop(index)
        return jsonify({'message': 'Lead deleted'})
    return jsonify({'error': 'Invalid index'}), 400

# ---------- FRONTEND ----------
@app.route('/')
def serve_login():
    return send_from_directory('../frontend', 'login.html')

@app.route('/<path:path>')
def serve_files(path):
    return send_from_directory('../frontend', path)

if __name__ == "__main__":
    app.run(debug=True)

