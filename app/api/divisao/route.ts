import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const a = parseFloat(searchParams.get("a") || "0");
  const b = parseFloat(searchParams.get("b") || "0");

  if (b === 0) {
    return NextResponse.json({ resultado: "Erro: divisão por zero" }, { status: 400 });
  }

  return NextResponse.json({ resultado: a / b });
}
