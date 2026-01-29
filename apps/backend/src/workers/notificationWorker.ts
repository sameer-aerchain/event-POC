import { redis } from "../redis/client";
import { io } from "../socket";
import { NotificationPayload } from "@repo/shared/types/notification";

const STREAM = "notifications.stream";
const GROUP = "notification-workers";
const CONSUMER = "worker-1";


async function initGroup() {
  try {
    await redis.xgroup("CREATE", STREAM, GROUP, "$", "MKSTREAM");
  } catch (err) {

    console.error(err);
  }
}

export async function startNotificationWorker() {
  await initGroup();

  while (true) {
    const response = await redis.xreadgroup(
      "GROUP", GROUP, CONSUMER,
      "BLOCK", 5000,
      "COUNT", 5,
      "STREAMS", STREAM, ">"
    );

    if (!response) continue;

    const [, messages] = response[0];

    for (const [id, fields] of messages) {
      const data = Object.fromEntries(
        fields.reduce((acc, cur, i) => {
          if (i % 2 === 0) acc.push([cur, fields[i + 1]]);
          return acc;
        }, [] as any)
      );

      const notification: NotificationPayload = {
        eventId: id,
        userId: data.userId,
        type: data.type,
        message: data.message,
        createdAt: Number(data.createdAt)
      };

      io.to(notification.userId).emit("notification", notification);

      await redis.xack(STREAM, GROUP, id);
    }
  }
}
