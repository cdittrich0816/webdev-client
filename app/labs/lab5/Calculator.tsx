"use client";

import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};
const field = "rounded border border-neutral-300 px-3 py-1.5";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op = operation) => {
    const response = await fetch(`/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`);
    const data = await response.json();
    if (!response.ok) {
      setError(data.error);
      setResult("");
      return;
    }
    setError("");
    setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };

  return (
    <div id="wd-calculator-next-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="mb-2">
        A:{" "}
        <input
          className={field}
          type="number"
          placeholder="A"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </div>
      <div className="mb-2">
        B:{" "}
        <input
          className={field}
          type="number"
          placeholder="B"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>
      <div className="mb-2">
        Operation:{" "}
        <select
          className={field}
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </div>
      <button
        type="button"
        id="wd-calculate"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={() => calculate()}
      >
        Calculate
      </button>
      <div>
        <input className={field} readOnly value={error || result} />
      </div>
      <hr />
    </div>
  );
}
