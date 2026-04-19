
import { socket } from "./socket";

// connect
export const connectSocket = (token) => {
  if (token) {
    socket.auth = { token };
  }
  socket.connect();
};

// disconnect
export const disconnectSocket = () => {
  socket.disconnect();
};

// emit
export const sendMessage = (msg) => {
  socket.emit("send_message", msg);
};

// listeners
export const onMessage = (callback) => {
  socket.on("receive_message", callback);
};

// remove listener
export const offMessage = () => {
  socket.off("receive_message");
};