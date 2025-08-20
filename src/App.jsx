import { useEffect, useState } from "react";
import "./index.css";

const Caixa_eletronico = () => {
  const [saldo, setSaldo] = useState(0);
  const [valor, setValor] = useState("");
  const backend = "http://127.0.0.1:5000";
  const verSaldo = async () => {
    const res = await fetch("http://127.0.0.1:5000/saldo");
    const data = await res.json();
    setSaldo(data.saldo);
    // alert(`R$${saldo}`);
  };

  const depositar = async () => {
    const res = await fetch("http://127.0.0.1:5000/depositar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ valor: parseFloat(valor) }),
    });

    const data = await res.json();
    setSaldo(data.saldo);
    setValor("");
    alert("depositado");
  };

  useEffect(() => {
    verSaldo();
  }, []);
  const sacar = async () => {
    if (!valor) return;
    const res = await fetch(`${backend}/sacar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ valor: Number(valor) }),
    });

    const data = await res.json();
    if (data.erro) alert(data.erro);
    else alert(data.mensagem);
    verSaldo();
    setSaldo("");
  };
  return (
    <div className="flex bg-blue-500 gap-2 rounded-xl items-center justify-between flex-col p-2 h-[300px] border">
      <section className="border p-2 text-center justify-center items-center flex w-[98%] rounded-xl h-[30%] mt-1.5">
        Saldo: R$ {saldo}
      </section>
      <section
        id="section_visor"
        className="flex flex-wrap rounded-lg w-[230px] gap-2 h-[200px] border justify-center items-center bg-slate-600"
      >
        <input
          type="number"
          placeholder="Digite um valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          className="pl-2 rounded-xl"
        />
        <button className="shadow-lg shadow-sky-500" onClick={verSaldo}>
          Ver
        </button>
        <button className="shadow-lg shadow-sky-500" onClick={sacar}>
          Sacar
        </button>
        <button className="shadow-lg shadow-sky-500" onClick={depositar}>
          Depositar
        </button>
        <button className="shadow-lg shadow-sky-500">Pix</button>
        <button className="shadow-lg shadow-sky-500">TED</button>
        <button className="shadow-lg shadow-sky-500">Sair</button>
      </section>
    </div>
  );
};

export default Caixa_eletronico;
