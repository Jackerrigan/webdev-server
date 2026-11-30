"use client";
import { useState } from "react";

export default function QueryParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const link = (operation: string) =>
    `${HTTP_SERVER}/lab5/calculator?operation=${operation}&a=${a}&b=${b}`;
  return (
    <div id="wd-query-parameters">
      <h3>Query Parameters</h3>
      <input
        id="wd-query-parameter-a"
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        id="wd-query-parameter-b"
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <br />
      <a id="wd-query-parameter-add" href={link("add")}>
        Add {a} + {b}
      </a>
      <br />
      <a id="wd-query-parameter-subtract" href={link("subtract")}>
        Subtract {a} - {b}
      </a>
      <br />
      <a id="wd-query-parameter-multiply" href={link("multiply")}>
        Multiply {a} * {b}
      </a>
      <br />
      <a id="wd-query-parameter-divide" href={link("divide")}>
        Divide {a} / {b}
      </a>
    </div>
  );
}
