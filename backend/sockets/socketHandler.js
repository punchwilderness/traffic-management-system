import { Server } from "socket.io";
import registerListener from "../redis/subscriber.js";

let ioInstance;

const setupWebSocket = (server) => {
  console.log("Setting up WebSocket server");
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  ioInstance = io;

  io.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("subscribe", (data) => {
      const { junctionId } = data;
      socket.join(junctionId);
      console.log(`Client subscribed to ${junctionId}`);

      // Fix the callback function
      registerListener(
        junctionId,
        (junctionId, signalState) => {
          console.log(`Received signal state for ${junctionId}:`, signalState);
          io.to(junctionId).emit("signalUpdate", { junctionId, signalState });
        },
        socket
      );
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  console.log("WebSocket server initialized");
};

export default setupWebSocket;
