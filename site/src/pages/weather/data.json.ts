import { clientData } from "../../lib/climate";
export const GET = () => new Response(JSON.stringify(clientData()), { headers: { "Content-Type": "application/json" } });
