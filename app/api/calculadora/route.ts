import { NextRequest, NextResponse } from "next/server";

export async function GET( req: NextRequest){
    const { searchParams } = new URL(req.url);
    const opecacao = searchParams.get("op");
    const a = parseFloat( searchParams.get("a") || "0");
    const b = parseFloat( searchParams.get("b") || "0");

    let resultado: number | string;

    switch (opecacao){
        case "soma": 
            resultado = a + b;
            break;
        case "subtracao": 
            resultado = a - b;
            break;
        case "multiplicacao":
            resultado = a * b;
            break;
        case "divisao":
            resultado = b !== 0 ? a / b : "Erro: divisão por zero";
            break;
        default: 
            resultado = "Operação inválida";
    }

    return NextResponse.json({resultado})
}