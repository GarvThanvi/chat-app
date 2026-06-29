import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket;
  room: string;
}
let allSockets: User[] = [];

wss.on("connection", (socket) => {
  console.log(`user connected`);

  socket.on("message", (message) => {
    const parsedMessage = JSON.parse(message.toString());
    console.log(`parsed jo aaya ${parsedMessage}`);
    if (parsedMessage.type === "join") {
      allSockets.push({
        socket,
        room: parsedMessage.payload.roomId,
      });
      console.log(`current all sockets ${allSockets}`);
    }

    if (parsedMessage.type === "chat") {
      const currentSocket = allSockets.find((sock) => sock.socket === socket);
      console.log(`current sockte ${currentSocket}`);
      let currentRoomSockets: User[] = allSockets.filter(
        (sock) => sock.room === currentSocket?.room,
      );
      console.log(`current room sockets ${currentRoomSockets}`);

      for (let i = 0; i < currentRoomSockets.length; i++) {
        currentRoomSockets[i]?.socket.send(`${parsedMessage.payload.message}`);
      }
    }
  });

  socket.on("disconnect", (socket) => {});
});
