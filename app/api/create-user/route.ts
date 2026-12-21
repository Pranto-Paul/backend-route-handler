import { NextResponse } from "next/server";
import { users } from "../hello/route";

export async function POST(request: Request) {
  try {
    const { name, email, age } = await request.json();
    if (!name || !email || !age) {
      return NextResponse.json(
        { error: "Name, email, and age are required" },
        { status: 400 },
      );
    }
    const existUser = users.find((user) => user.email === email);
    if (existUser) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 },
      );
    }

    const newUser = {
      id: users.length + 1,
      name,
      email,
      age,
    };

    users.push(newUser);

    return NextResponse.json(
      {
        success: true,
        data: users,
        message: "user created successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
