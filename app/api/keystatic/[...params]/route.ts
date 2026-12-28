import { makeRouteHandler } from "@keystatic/next/route-handler";
import keystaticConfig from "@/keystatic.config";

/* Обробник створюється під час запиту, а не імпорту: без змінних Keystatic він кидає помилку,
   і інакше збірка не пройшла б, доки їх немає. */
const handle = () => makeRouteHandler({ config: keystaticConfig });

export function GET(request: Request) {
  return handle().GET(request);
}

export function POST(request: Request) {
  return handle().POST(request);
}
