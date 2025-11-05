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
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-gray-900">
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
      </div>
    </div>
  );
}
