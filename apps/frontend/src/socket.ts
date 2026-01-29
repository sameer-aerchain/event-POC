import { io } from "socket.io-client";

export const socket = io("http://localhost:3001", {
  auth: {
    token: "123" // userId for demo
  }
});
