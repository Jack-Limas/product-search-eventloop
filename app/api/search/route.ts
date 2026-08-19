import { NextRequest, NextResponse } from "next/server";
import { InMemoryProductRepository } from "@/infrastructure/repositories/InMemoryProductRepository";

const repository = new InMemoryProductRepository();

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const products = await repository.search(query);

  return NextResponse.json(products.map((product) => product.toJSON()));
}
