from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

saldo = 0.0

@app.route("/", methods=["GET"])
def home():
    return "Bem-vindo ao caixa eletrônico"

@app.route("/depositar", methods=["POST"])
def depositar():
    global saldo
    data = request.get_json()
    valor = data.get("valor", 0)
    saldo += valor
    return jsonify({"mensagem": f"Depositado R${valor}", "saldo": saldo})

@app.route("/sacar", methods=["POST"])
def sacar():
    global saldo
    data = request.get_json()
    valor = data.get("valor", 0)
    if valor > saldo:
        return jsonify({"erro": "Saldo insuficiente"}), 400
    saldo -= valor
    return jsonify({"mensagem": f"Sacado R${valor}", "saldo": saldo})

@app.route("/saldo", methods=["GET"])
def ver_saldo():
    return jsonify({"saldo": saldo})

@app.route("/sair", methods=["POST"])
def sair():
    return jsonify({"mensagem": "Sessão encerrada"})

if __name__ == "__main__":
    app.run(debug=True)
