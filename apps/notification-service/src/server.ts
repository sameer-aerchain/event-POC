import fastify from "fastify";
import { addClient, removeClient } from "./sse/connections";
import { startSubscriber } from "./redis/subscriber";

const app = fastify();

app.get("/events", (req, reply) => {
  const { userId } = req.query as { userId?: string };
  if (!userId) {
    return reply.code(400).send({ error: "userId is required" });
  }

  reply.raw.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });

  addClient(userId, reply.raw);

  req.raw.on("close", () => {
    removeClient(userId, reply.raw);
  });
});

startSubscriber().catch((error) => {
  console.error("Failed to start Redis subscriber:", error);
});

app.listen({ port: 4000, host: "0.0.0.0" }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Notification service listening on ${address}`);
});
