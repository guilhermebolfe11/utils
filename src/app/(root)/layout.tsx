import "../globals.css";
import "swiper/swiper-bundle.css";
import "simplebar-react/dist/simplebar.min.css";
import AppDocument from "../AppDocument";
import { siteMetadata } from "../siteMetadata";

export const metadata = siteMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <AppDocument locale="pt-br">{children}</AppDocument>;
}
