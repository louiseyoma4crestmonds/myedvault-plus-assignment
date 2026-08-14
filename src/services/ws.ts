import { WEBSOCKET_BASE_URL } from "@/services/ws_connection";

const GLOBAL_KEY = "__ws_socket";
let socket: WebSocket | null = (globalThis as any)[GLOBAL_KEY] ?? null;

export const isWebSocketActive = () => {
  if (!socket) return false;
  return (
    socket.readyState === WebSocket.OPEN ||
    socket.readyState === WebSocket.CONNECTING
  );
};

export const getWebSocket = () => socket;

export const connectWebSocket = (email: string) => {
  if (!socket) socket = (globalThis as any)[GLOBAL_KEY] ?? null;
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  )
    return;

  let url = WEBSOCKET_BASE_URL.replace(/^http/, "ws");
  url = url.replace("<str:email>", email);

  try {
    socket = new WebSocket(url);
    (globalThis as any)[GLOBAL_KEY] = socket;

    socket.onopen = () => {};

    socket.onmessage = () => {};

    socket.onclose = () => {
      socket = null;
      (globalThis as any)[GLOBAL_KEY] = null;
    };

    socket.onerror = () => {};
  } catch (error) {
    Math.abs(0);
  }
};

export const disconnectWebSocket = () => {
  const current: WebSocket | null =
    socket ?? (globalThis as any)[GLOBAL_KEY] ?? null;
  if (!current) return;
  try {
    current.close();
  } finally {
    socket = null;
    (globalThis as any)[GLOBAL_KEY] = null;
  }
};
