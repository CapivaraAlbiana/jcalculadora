"use client";

import { useState } from "react";

type CampoAtivo = "a" | "b";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export default function Home() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [resultado, setResultado] = useState<string | null>(null);
  const [ativo, setAtivo] = useState<CampoAtivo>("a");
  const [loading, setLoading] = useState(false);

  function adicionarNumero(n: string) {
    if (ativo === "a") setA((prev) => prev + n);
    else setB((prev) => prev + n);
  }

  function limpar() {
    if (ativo === "a") setA("");
    else setB("");
  }

  async function operar(operacao: "soma" | "subtracao" | "multiplicacao" | "divisao") {
    try {
      setLoading(true); 
      const aVal = a === "" ? "0" : a;
      const bVal = b === "" ? "0" : b;

      const res = await fetch(`${API_BASE}/${operacao}?a=${aVal}&b=${bVal}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Erro na operação.");
      setResultado(String(data.resultado));
    } catch (e: any) {
      setResultado(e?.message || "Erro na operação.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Calculadora em Java</h1>

        <div className="mb-3 space-y-2">
          <input
            type="text"
            value={a}
            onFocus={() => setAtivo("a")}
            onChange={(e) => setA(e.target.value)}
            readOnly
            placeholder="Número 1"
            className={`w-full p-3 border rounded-xl outline-none ${ativo === "a" ? "border-green-500" : "border-green-300"}`}
          />
          <input
            type="text"
            value={b}
            onFocus={() => setAtivo("b")}
            onChange={(e) => setB(e.target.value)}
            readOnly
            placeholder="Número 2"
            className={`w-full p-3 border rounded-xl outline-none ${ativo === "b" ? "border-green-500" : "border-green-300"}`}
          />
        </div>

        {/* Teclado numérico */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[1,2,3,4,5,6,7,8,9].map((n) => (
            <button
              key={n}
              onClick={() => adicionarNumero(String(n))}
              className="py-3 rounded-xl bg-blue-600 text-black hover:bg-blue-900 active:scale-95 transition"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => adicionarNumero("0")}
            className="col-span-2 py-3 rounded-xl bg-blue-500 text-black hover:bg-blue-600 active:scale-95 transition"
          >
            0
          </button>
          <button
            onClick={limpar}
            className="py-3 rounded-xl bg-red-500 text-white hover:bg-red-900 active:scale-95 transition"
          >
            C
          </button>
        </div>

        {/* Operações */}
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => operar("soma")} className="py-3 rounded-xl bg-green-600 text-black hover:bg-green-900 active:scale-95 transition">
            Somar
          </button>
          <button onClick={() => operar("subtracao")} className="py-3 rounded-xl bg-green-600 text-black hover:bg-green-900 active:scale-95 transition">
            Subtrair
          </button>
          <button onClick={() => operar("multiplicacao")} className="py-3 rounded-xl bg-green-600 text-black hover:bg-green-900 active:scale-95 transition">
            Multiplicar
          </button>
          <button onClick={() => operar("divisao")} className="py-3 rounded-xl bg-green-600 text-black hover:bg-green-900 active:scale-95 transition">
            Dividir
          </button>
        </div>

        <div className="mt-4 text-center">
          <span className="font-semibold">Resultado:</span>{" "}
          {loading ? "Calculando..." : (resultado ?? "-")}
        </div>

        <p className="mt-2 text-xs text-gray-500 text-center">
          API: {API_BASE}
        </p>
      </div>
    </main>
  );
}