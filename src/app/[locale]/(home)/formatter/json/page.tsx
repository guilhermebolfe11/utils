import React from "react";
import JsonFormatter from "@/components/formatter/JsonFormatter";
import ToolPageHeader from "@/components/common/ToolPageHeader";
import { createToolMetadata } from "@/lib/pageMetadata";

export const generateMetadata = createToolMetadata("/formatter/json");

export default function Json() {
    return (
        <div className="grid grid-cols-12 gap-4 md:gap-6">
            <ToolPageHeader
                title="JSON Formatter"
                description="Format and validate your JSON data with syntax highlighting"
            />
            <div className="col-span-12 space-y-6">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 md:p-6">
                    <JsonFormatter/>
                </div>
            </div>
        </div>
    );
}