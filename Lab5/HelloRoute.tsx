"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  const fetchHello = async () => {
    const response = await fetch("/api/lab5/hello");
    const data = await response.json();
    setHello(data);
  };
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <div>
      <h4>GET /api/lab5/hello (Next.js Route Handler)</h4>
      <pre>{JSON.stringify(hello, null, 2)}</pre>
    </div>
  );
}
