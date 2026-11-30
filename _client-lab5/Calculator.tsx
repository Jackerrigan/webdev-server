"use client";
import { useState } from "react";

type CalcResult = {
  a?: number;
  b?: number;
  operation?: string;
  result?: number;
  error?: string;
};

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const [operation, setOperation] = useState("add");
  const [data, setData] = useState<CalcResult | null>(null);

  const calculate = async () => {
    const params = new URLSearchParams({ a, b, operation });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    setData(await response.json());
  };

  return (
    <div id="wd-calculator-next-api">
      <h4>Calculator (Next.js Web API)</h4>
      <input
        id="wd-calc-a"
        type="number"
        className="form-control mb-2"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        id="wd-calc-b"
        type="number"
        className="form-control mb-2"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <select
        id="wd-calc-operation"
        className="form-select mb-2"
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="add">Add</option>
        <option value="subtract">Subtract</option>
        <option value="multiply">Multiply</option>
        <option value="divide">Divide</option>
      </select>
      <button
        id="wd-calc-submit"
        className="btn btn-primary mb-2"
        onClick={calculate}
      >
        Calculate
      </button>
      {data && (
        <div id="wd-calc-result">
          {data.error ? (
            <span className="text-danger">{data.error}</span>
          ) : (
            <span>
              {data.a} {SYMBOLS[data.operation ?? ""]} {data.b} = {data.result}
            </span>
          )}
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
      <hr />
    </div>
  );
}
