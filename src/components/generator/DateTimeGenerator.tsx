"use client";

import React from "react";
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const formats = [
    { key: "ISO", label: "dateTime.iso" },
    { key: "Locale", label: "dateTime.locale" },
    { key: "UTC", label: "dateTime.utc" },
    { key: "DateOnly", label: "dateTime.dateOnly" },
    { key: "TimeOnly", label: "dateTime.timeOnly" },
    { key: "Timestamp", label: "dateTime.timestamp" },
    { key: "Time", label: "dateTime.time" },
    { key: "TimeZoneOffset", label: "dateTime.timeZoneOffset" },
] as const;

const DateTimeGenerator: React.FC<{ date: Date }> = ({ date }) => {
    const t = useTranslate();

    const formatDate = (type: string) => {
        switch (type) {
            case "ISO":
                return date.toISOString();
            case "Locale":
                return date.toLocaleString();
            case "UTC":
                return date.toUTCString();
            case "DateOnly":
                return date.toISOString().split("T")[0];
            case "TimeOnly":
                return date.toISOString().split("T")[1];
            case "Timestamp":
                return date.getTime().toString();
            case "Time":
                return date.toTimeString();
            case "TimeZoneOffset":
                return date.getTimezoneOffset()/60 + " hours";
            default:
                return "";
        }
    };

    return (
        <div>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {t("dateTime.current")}
            </span>
            {formats.map((f) => (
                <CopyText key={f.key} value={formatDate(f.key)} label={t(f.label)} />
            ))}
        </div>
    );
};

export default DateTimeGenerator;