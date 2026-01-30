import { redisSubscriber } from "@repo/shared/redis/client";
import type { NotificationEvent } from "@repo/shared/types/notification";
import { notifyUser } from "../sse/connections";

let started = false;

export async function startSubscriber() {
  if (started) return;
  started = true;

  redisSubscriber.on("error", (err) => {
    console.error("Redis subscriber error:", err);
  });

  await redisSubscriber.subscribe("notifications");

  redisSubscriber.on("message", (_, message) => {
    try {
      const event = JSON.parse(message) as NotificationEvent;
      notifyUser(event.userId, event);
    } catch (error) {
      console.error("Invalid notification payload:", error);
    }
  });
}
