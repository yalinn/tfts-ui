const config = {
    WEBSITE_VERSION: '0.0.1',
    PUBLIC_URL: "https://www.ppnel.com",
    PORT: process.env.EXPO_PUBLIC_PORT || 3000,
    API_URI: "https://api.ppnel.com",
    SOCKET_URI: "wss://io.ppnel.com",
    API_PORT: process.env.EXPO_PUBLIC_API_PORT || 5000,
    WS_PORT: process.env.EXPO_PUBLIC_SOCKET_PORT || 3500,
    LAN_IP: process.env.EXPO_PUBLIC_LAN_IP || "127.0.0.1",
    COOKIE_NAME: "TFTS_SESSION",
    COOKIE_TTL: 60 * 60 * 24 * 365, // 1 year in seconds
    LANGUAGES: {
        locales: ["tr", "en"],
        defaultLocale: "en",
    }
}
export default config;
