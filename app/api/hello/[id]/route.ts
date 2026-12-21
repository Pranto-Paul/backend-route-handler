import { NextRequest } from "next/server";
import { users } from "../route";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/hello/[id]">,
) {
  try {
    const { id } = await ctx.params;
    const userId = parseInt(id);

    if (Number.isNaN(userId)) {
      return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const user = users.find((user) => user.id === userId);

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json(user);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  ctx: RouteContext<"/api/hello/[id]">,
) {
  try {
    const { id } = await ctx.params;
    const userId = parseInt(id);

    if (Number.isNaN(userId)) {
      return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const user = users.find((user) => user.id === userId);

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const { name, email, age } = await request.json();

    if (!name || !email || age === undefined) {
      return Response.json(
        { error: "Name, email, and age are required" },
        { status: 400 },
      );
    }

    user.name = name;
    user.email = email;
    user.age = age;

    return Response.json(user);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  ctx: RouteContext<"/api/hello/[id]">,
) {
  try {
    const { id } = await ctx.params;
    const userId = parseInt(id);

    if (Number.isNaN(userId)) {
      return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const userIdx = users.findIndex((user) => user.id === userId);

    if (userIdx === -1) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const body = await request.json();

    users[userIdx] = {
      ...users[userIdx],
      ...body,
      id: userId,
    };

    return Response.json(users);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  ctx: RouteContext<"/api/hello/[id]">,
) {
  try {
    const { id } = await ctx.params;
    const userId = parseInt(id);

    if (Number.isNaN(userId)) {
      return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const userIdx = users.findIndex((user) => user.id === userId);

    if (userIdx === -1) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const delteUser = users[userIdx];
    users.splice(userIdx, 1);

    return Response.json(delteUser);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
