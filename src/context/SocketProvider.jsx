
import { createContext, useContext, useEffect } from "react";
import { connectSocket, disconnectSocket } from "../socket/socketService";

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {

  useEffect(() => {
    const token = localStorage.getItem("token");

    connectSocket(token);

    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <SocketContext.Provider value={{}}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => useContext(SocketContext);