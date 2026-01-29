import { redis } from "./client";
import type { NotificationPayload } from "@repo/shared/types/notification";

const STREAM_KEY = "notifications.stream";

export async function publishNotification(
  payload: Omit<NotificationPayload, "eventId">
) {
  await redis.xadd(
    STREAM_KEY,
    "*",
    "userId", payload.userId,
    "type", payload.type,
    "message", payload.message,
    "createdAt", payload.createdAt.toString()
  );
}
