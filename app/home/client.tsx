"use client";

import { useState } from "react";

export function ClientCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 shadow-lg">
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
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          Decrement
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          Increment
        </button>
      </div>
    </div>
  );
}

export function ServerCounter(props: {
  count: number;
  increment: () => Promise<void>;
  deincrement: () => Promise<void>;
}) {
  const count = props.count;
  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-2 text-purple-900">
        Server Counter
      </h2>
      <p className="text-sm text-purple-700 mb-4">
        Runs on Cloudflare Workers. Persists in KV storage.
      </p>
      <div className="bg-white rounded-lg p-6 mb-4 shadow-inner">
        <p className="text-center text-6xl font-bold text-purple-600">
          {count}
        </p>
      </div>
      <div className="flex gap-3">
        <form action={props.deincrement} className="flex-1">
          <button
            type="submit"
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Decrement
          </button>
        </form>
        <form action={props.increment} className="flex-1">
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Increment
          </button>
        </form>
      </div>
    </div>
  );
}
