import { users } from "../route";

export async function GET(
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

    return Response.json(user);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
