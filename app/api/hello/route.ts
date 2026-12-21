import { NextRequest, NextResponse } from "next/server";

export const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    age: 25,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    age: 30,
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    age: 28,
  },
];

export function filterUsers(
  sourceUsers: typeof users,
  name?: string | null,
  age?: string | null,
) {
  let filteredUsers = sourceUsers;

  if (name) {
    const normalizedName = name.trim().toLocaleLowerCase();
    if (normalizedName) {
      filteredUsers = filteredUsers.filter((user) =>
        user.name.toLocaleLowerCase().includes(normalizedName),
      );
    }
  }

  if (age) {
    const parsedAge = Number(age);
    if (!Number.isNaN(parsedAge)) {
      filteredUsers = filteredUsers.filter((user) => user.age === parsedAge);
    }
  }

  return filteredUsers;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const filteredUsers = filterUsers(
      users,
      searchParams.get("name"),
      searchParams.get("age"),
    );

    return NextResponse.json(
      {
        success: true,
        data: filteredUsers,
        total: filteredUsers.length,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get users",
      },
      { status: 500 },
    );
  }
}
