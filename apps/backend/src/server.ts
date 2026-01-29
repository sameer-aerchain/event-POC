import express from "express";
import { startNotificationWorker } from "./workers/notificationWorker";
import { publishNotification } from "./redis/streamProducer";
import "./socket"

const app = express();
app.use(express.json());

app.post("/trigger", async (req, res) => {
  await publishNotification({
    userId: "123",
    type: "UPLOAD_DONE",
    message: "Your upload is complete",
    createdAt: Date.now()
  });

  console.log("notification published");

  res.send({ success: true });
});

startNotificationWorker();
app.listen(3000, () => console.log("API running"));
