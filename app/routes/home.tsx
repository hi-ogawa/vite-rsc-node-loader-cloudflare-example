import type { Route } from "./+types/home";
import { env } from "cloudflare:workers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Router RSC App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export function ServerComponent() {
  // TODO: server action counter example
  env.KV;
  return (
    <div>
      hello
      <form>
        <button>Increment</button>
        <button>Decrement</button>
      </form>
    </div>
  );
}
