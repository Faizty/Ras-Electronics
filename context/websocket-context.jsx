// Stub context - messaging functionality has been removed
export function useWebSocket() {
  return {
    isConnected: false,
    connectionState: "disconnected",
    messages: [],
    sendMessage: () => {},
  }
}

export const WebSocketProvider = ({ children }) => children
