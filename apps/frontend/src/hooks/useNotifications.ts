import { useEffect } from "react";
import { socket } from "../socket";

export function useNotifications() {
  useEffect(() => {
    socket.on("notification", data => {
      console.log("Notification:", data);
    });

    return () => {
      socket.off("notification");
    };
  }, []);
}
