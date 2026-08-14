import { useEffect, useRef, useState, useCallback } from "react";

interface ConnectionStatus {
  connected: boolean;
  error?: string;
}

export function useChatWebSocket() {
  const wsRef = useRef<WebSocket | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>({ connected: false });

  const email =
    typeof window !== "undefined" ? sessionStorage.getItem("email") : null;

  const connect = useCallback(() => {
    if (!email) {
      setStatus({
        connected: false,
        error: "No email found in sessionStorage",
      });
      return;
    }

    const url = `ws://127.0.0.1:8000/ws/chatapp/${email}/`;

    wsRef.current = new WebSocket(url);

    wsRef.current.onopen = () => {
      setStatus({ connected: true });
    };

    wsRef.current.onerror = () => {
      setStatus({ connected: false, error: "WebSocket error" });
    };

    wsRef.current.onclose = () => {
      setStatus({ connected: false });
    };
  }, [email]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
      setStatus({ connected: false });
    }
  }, []);

  useEffect(() => {
    if (email) connect();

    return () => {
      disconnect();
    };
  }, [email, connect, disconnect]);

  return { status, connect, disconnect };
}
