import type { Metadata } from "next";
import NotFoundContent from "@/components/common/NotFoundContent";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
};

export default function NotFound() {
    return <NotFoundContent />;
}
