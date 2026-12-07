import { ImageResponse } from "next/og";
import OpenGraphCard from "@/components/common/OpenGraphCard";

export const alt = "Utils — Free Online Developer Tools";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(<OpenGraphCard locale="en" />, size);
}
