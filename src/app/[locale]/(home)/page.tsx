import React from "react";
import HomeContent from "@/components/common/HomeContent";

export { createHomeMetadata as generateMetadata } from "@/lib/pageMetadata";

export default function Home() {
    return <HomeContent />;
}