"use client";

import { useState, useOptimistic, useTransition } from "react";

export function ClientCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-blue-50 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-2 text-blue-900">Client Counter</h2>
      <p className="text-sm text-blue-700 mb-4">
        Runs in your browser. State is reset on page refresh.
      </p>
      <div className="bg-white rounded-lg p-6 mb-4 shadow-inner">
        <p className="text-center text-6xl font-bold text-blue-600">{count}</p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg cursor-pointer"
        >
          Decrement
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg cursor-pointer"
        >
          Increment
        </button>
      </div>
    </div>
  );
}

export function ServerCounter(props: {
  value: number;
  onChange: (delta: number) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  const [optimisticCount, setOptimisticCount] = useOptimistic(
    props.value,
    (count, change: number) => count + change,
  );

  function optimisticOnChange(delta: number) {
    setOptimisticCount(delta);
    startTransition(async () => {
      await props.onChange(delta);
    });
  }

  return (
    <div className="bg-purple-50 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-2 text-purple-900">
        Server Counter
      </h2>
      <p className="text-sm text-purple-700 mb-4">
        Runs on Cloudflare Workers. Persists in KV storage.
      </p>
      <div className="bg-white rounded-lg p-6 mb-4 shadow-inner">
        <p className="text-center text-6xl font-bold text-purple-600">
          {optimisticCount}
        </p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => optimisticOnChange(-1)}
          className={`flex-1 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg cursor-pointer ${isPending ? "bg-purple-300" : "bg-purple-500 hover:bg-purple-600"}`}
        >
          Decrement
        </button>
        <button
          onClick={() => optimisticOnChange(+1)}
          className={`flex-1 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg cursor-pointer ${isPending ? "bg-purple-400" : "bg-purple-600 hover:bg-purple-700"}`}
        >
          Increment
        </button>
      </div>
    </div>
  );
}
