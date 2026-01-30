export type NotificationEvent = {
    userId: string;
    type: "ORDER_CREATED" | "BID_UPDATED";
    message: string;
    createdAt: number;
  };
  