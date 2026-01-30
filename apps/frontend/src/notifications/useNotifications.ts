import { useEffect, useState } from "react";

export function useNotifications(userId: string) {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    console.log("opening event source");
    const es = new EventSource(
      `http://localhost:4000/events?userId=${userId}`
    );

    es.onmessage = (event) => {
      setNotifications(prev => [JSON.parse(event.data), ...prev]);
    };

    return () =>{
        console.log("closing event source");
        es.close()
    };
  }, [userId]);

  return notifications;
}
