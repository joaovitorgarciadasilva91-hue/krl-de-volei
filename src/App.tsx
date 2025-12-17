import { useState } from "react";
import { askGemini } from "./services/gemini";

export default function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  async function send() {
    setResponse("Pensando...");
    const res = await askGemini(input);
    setResponse(res);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Voleizin AI</h1>
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        rows={4}
        style={{ width: "100%" }}
      />
      <button onClick={send}>Enviar</button>
      <pre>{response}</pre>
    </div>
  );
}
