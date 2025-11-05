import { ClientCounter } from "./client";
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
  const serverCount = await Counter.get();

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

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-2 text-purple-900">
              Server Counter
            </h2>
            <p className="text-sm text-purple-700 mb-4">
              Runs on Cloudflare Workers. Persists in KV storage.
            </p>
            <div className="bg-white rounded-lg p-6 mb-4 shadow-inner">
              <p className="text-center text-6xl font-bold text-purple-600">
                {serverCount}
              </p>
            </div>
            <div className="flex gap-3">
              <form
                action={async () => {
                  "use server";
                  await Counter.change(-1);
                }}
                className="flex-1"
              >
                <button
                  type="submit"
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
                >
                  Decrement
                </button>
              </form>
              <form
                action={async () => {
                  "use server";
                  await Counter.change(1);
                }}
                className="flex-1"
              >
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
                >
                  Increment
                </button>
              </form>
            </div>
          </div>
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
