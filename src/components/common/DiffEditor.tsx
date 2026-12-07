"use client";

import dynamic from "next/dynamic";
import React, {useRef} from "react";
import { useTheme } from "@/context/ThemeContext";
import { useTranslate } from "@/i18n/LocaleProvider";

function EditorLoading() {
    const t = useTranslate();
    return <div className="flex items-center justify-center h-[70vh]">{t("editor.loading")}</div>;
}

const MonacoEditor = dynamic(
    () => import("@monaco-editor/react").then(mod => ({ default: mod.DiffEditor })),
    {
        ssr: false,
        loading: EditorLoading
    }
);


export default function DiffEditor() {
    const editorRef = useRef<unknown>(null);

    const handleMount = (editor: unknown) => {
        editorRef.current = editor;
    };

    const { theme } = useTheme();

    return (
        <React.Fragment>
            <div className="w-full h-[70vh]">
                <MonacoEditor
                    theme={theme === "dark" ? "vs-dark" : "light"}
                    onMount={handleMount}
                    options={{
                        renderSideBySide: true,
                        minimap: { enabled: true },
                        originalEditable: true,
                        renderSideBySideInlineBreakpoint: 0,
                    }}
                />
            </div>
        </React.Fragment>
    );
}
