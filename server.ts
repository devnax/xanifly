
import { serve } from "xanix/server";
import { Hono } from "hono";

const app = new Hono();
app.use("*", (c) => serve(c));

Bun.serve({
  port: 3000,
  fetch: async (req: Request) => {
    return await serve(req) as Response
  },
});

console.log("Server is running on http://localhost:3000");
