import { useEffect, useRef, useState } from "react";
import "./App.css";

const App = () => {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "join", payload: { roomId: "red" } }));
    };
    ws.onmessage = (e) => {
      setMessages((m) => [...m, e.data]);
    };
    wsRef.current = ws;
    return () => ws.close();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
        {messages.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>
      <div style={{ display: "flex" }}>
        <input
          ref={inputRef}
          placeholder="Type a message..."
          style={{ flex: 1, padding: 12, border: "1px solid #ccc" }}
        />
        <button
          onClick={() => {
            const val = inputRef.current?.value;
            if (!val) return;
            wsRef.current?.send(
              JSON.stringify({ type: "chat", payload: { message: val } })
            );
            inputRef.current.value = "";
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default App;
