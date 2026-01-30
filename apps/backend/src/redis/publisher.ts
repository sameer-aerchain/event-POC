import { redisPublisher } from "@repo/shared/redis/client";
import { NotificationEvent } from "@repo/shared/types/notification";

export async function publishNotification(event: NotificationEvent) {
  await redisPublisher.publish("notifications", JSON.stringify(event));
}
