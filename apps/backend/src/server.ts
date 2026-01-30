import fastify from "fastify";
import { publishNotification } from "./redis/publisher";


const app = fastify();

app.post("/order", async () => {
  const order = { id: 456 };

  console.log("Publishing notification for order", order);

  await publishNotification({
    userId: "123",
    type: "ORDER_CREATED",
    message: `Your order #${order.id} is placed`,
    createdAt: Date.now(),
  });

  console.log("Notification published");
  return { success: true };
});

app.listen({ port: 3000, host: "0.0.0.0" }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Backend service listening on ${address}`);
});