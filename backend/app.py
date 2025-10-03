from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)
CORS(app)

# Function to get a DB connection per request
def get_db_connection():
    return psycopg2.connect(
        host="firstdb.c7wkwq2i2yjk.ap-southeast-1.rds.amazonaws.com",
        database="postgres",
        user="postgres",
        password="`1234567890"
    )

@app.route('/')
def home():
    return "✅ Flask is running on Elastic Beanstalk!"

@app.route('/add', methods=['POST'])
def add_entry():
    data = request.json
    text = data.get('text')
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("INSERT INTO entries (text_entry) VALUES (%s)", (text,))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Entry added successfully'})

@app.route('/list', methods=['GET'])
def list_entries():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM entries")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    results = [{'id': row[0], 'text': row[1]} for row in rows]
    return jsonify(results)

@app.route('/delete/<int:entry_id>', methods=['DELETE'])
def delete_entry(entry_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM entries WHERE id = %s RETURNING id", (entry_id,))
    deleted = cur.fetchone()
    conn.commit()
    cur.close()
    conn.close()
    if deleted:
        return jsonify({'message': 'Entry deleted successfully'})
    else:
        return jsonify({'error': 'Entry not found'}), 404


# For locally 
# if __name__ == '__main__':
#     app.run(debug=True, host='0.0.0.0', port=5000)
    
# For Elastic Beanstalk
application = app
