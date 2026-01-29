import { Server } from "socket.io";

export const io = new Server(3001, {
  cors: { origin: "*" }
});

io.on("connection", socket => {

    console.log("socket connected:", socket.id);
    console.log("auth:", socket.handshake.auth);


  const token = socket.handshake.auth.token;

  const userId = token; 
  
  if(!userId){
    console.log("no userId");
socket.disconnect();
return; 
}

  socket.join(userId);

  console.log("User connected:", userId);
});
