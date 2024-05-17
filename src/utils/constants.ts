import OPT from "@/config";
export const NodeEnv = process.env.NODE_ENV as "development" | "production";
export const DOMAIN = {
  development: `http://${OPT.LAN_IP || "127.0.0.1"}:${OPT.PORT}`,
  production: OPT.PUBLIC_URL,
}[NodeEnv];
export const API_URL = {
  development: OPT.LAN_IP
    ? `http://${OPT.LAN_IP}:${OPT.API_PORT}`
    : OPT.API_URI,
  production: OPT.API_URI,
}[NodeEnv];
export const SOCKET_URL = {
  development: OPT.LAN_IP
    ? `ws://${OPT.LAN_IP}:${OPT.WS_PORT}`
    : OPT.SOCKET_URI,
  production: OPT.SOCKET_URI,
}[NodeEnv];
