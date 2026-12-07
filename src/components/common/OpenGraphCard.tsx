import type { Locale } from "@/i18n/routing";

export default function OpenGraphCard({ locale }: { locale: Locale }) {
    const isPortuguese = locale === "pt-br";

    return (
        <div
            style={{
                display: "flex",
                width: "100%",
                height: "100%",
                padding: 48,
                background: "#f4f6ff",
                fontFamily: "Arial",
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: 56,
                    borderRadius: 32,
                    border: "1px solid #e4e7ec",
                    background: "#ffffff",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                        style={{
                            display: "flex",
                            width: 52,
                            height: 52,
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 14,
                            background: "#465fff",
                            color: "#ffffff",
                            fontSize: 36,
                            fontWeight: 700,
                        }}
                    >
                        U
                    </div>
                    <div style={{ color: "#344054", fontSize: 28, fontWeight: 700 }}>UTILS</div>
                </div>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        color: "#101828",
                        fontSize: 68,
                        fontWeight: 700,
                        lineHeight: 1.1,
                    }}
                >
                    {isPortuguese ? (
                        <>
                            <span>Ferramentas online,</span>
                            <span>sem complicação.</span>
                        </>
                    ) : (
                        <>
                            <span>Developer tools,</span>
                            <span>made simple.</span>
                        </>
                    )}
                </div>
                <div style={{ display: "flex", gap: 16, color: "#475467", fontSize: 24 }}>
                    {isPortuguese ? (
                        <>
                            <span>Formatar</span>
                            <span>Gerar</span>
                            <span>Converter</span>
                            <span>Comparar</span>
                        </>
                    ) : (
                        <>
                            <span>Format</span>
                            <span>Generate</span>
                            <span>Convert</span>
                            <span>Compare</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
