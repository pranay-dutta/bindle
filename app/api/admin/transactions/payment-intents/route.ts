import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

const GET = async (request: NextRequest) => {
  const params = request.nextUrl.searchParams;

  const limit = Number(params.get("limit")) || 10;
  const starting_after = params.get("starting_after") || undefined;

  const data = await stripe.paymentIntents.list({ limit, starting_after });

  return NextResponse.json(data, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
export { GET };
