import type { NextConfig } from "next";
import { allTools } from "./src/data/toolCatalog";

const nextConfig: NextConfig = {
    async redirects() {
        return allTools.map((tool) => ({
            source: tool.path,
            destination: `/pt-br${tool.path}`,
            permanent: true,
        }));
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "DENY" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                ],
            },
        ];
    },
};

export default nextConfig;
