import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const authHeader = request.headers.get("Authorization");

  return NextResponse.json(
    { success: true, headers: authHeader },
    {
      status: 200,
      headers: {
        "X-Profile-Route": "profile",
      },
    },
  );
}
