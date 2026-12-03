"use client";

import { useState } from "react";
import * as client from "./client";

export default function ConnectionStatus() {
  const [status, setStatus] = useState("Click to read the connection status.");
  const readStatus = async () => {
    try {
      const { state } = await client.fetchConnection();
      setStatus(`Database ${state}`);
    } catch {
      setStatus("Server not reachable");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <button
        type="button"
        onClick={readStatus}
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>
      <p>{status}</p>
      <hr />
    </div>
  );
}
