import { ClientCounter, ServerCounter } from "./client";
import { Counter } from "./kv";

export function meta() {
  return [
    { title: "Vite + React Router RSC + Cloudflare" },
    {
      name: "description",
      content:
        "Full-stack demo application built with React Router RSC and Cloudflare Workers",
    },
  ];
}

export async function ServerComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Vite + React Router RSC + Cloudflare
          </h1>
          <p className="text-xl text-gray-600">
            Full-stack demo with client-side and server-side state
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <ClientCounter />
          <ServerCounter
            count={await Counter.get()}
            increment={async () => {
              "use server";
              await Counter.change(1);
            }}
            deincrement={async () => {
              "use server";
              await Counter.change(-1);
            }}
          />
        </div>

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>
            The <strong>Client Counter</strong> uses React useState and runs
            entirely in the browser.
          </p>
          <p className="mt-2">
            The <strong>Server Counter</strong> uses React Server Actions and
            persists to Cloudflare KV.
          </p>
        </footer>
      </div>
    </div>
  );
}
