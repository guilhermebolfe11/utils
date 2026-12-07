'use client';

import React, {useState, useRef, useEffect} from "react";
import TextArea from "@/components/common/TextArea";
import Label from "@/components/common/Label";
import { IoCopyOutline } from "react-icons/io5";
import { useTranslate } from "@/i18n/LocaleProvider";


const JsonFormatter: React.FC = () => {
    const t = useTranslate();
    const [value, setValue] = useState("");
    const [copyText, setCopyText] = useState(t("common.copy"));
    const [error, setError] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    function handleFormatJson(value: string) {
        setValue(value);
        try {
            const jsonObject = JSON.parse(value);
            setValue(JSON.stringify(jsonObject, null, 4));
            setError(false);
        } catch (error) {
            setError(true);
        }
    }

    const copyValue = () => {
        navigator.clipboard.writeText(value).then(() => {
            setCopyText(t("common.copied"));
            timerRef.current = setTimeout(() => setCopyText(t("common.copy")), 2000);
        }).catch(() => { /* clipboard access denied */ });
    };

    return (
        <React.Fragment>
            <button
                onClick={copyValue}
                disabled={!value || error}
                className="inline-flex cursor-pointer items-center gap-1 py-3 pl-3.5 pr-3 text-sm font-medium text-gray-700 dark:border-gray-800 dark:text-gray-400"
            >
                <IoCopyOutline />
                <div>{copyText}</div>
            </button>
            <div className="flex-1">
                <Label>JSON</Label>
                <TextArea value={value} className="h-[70vh] w-full" error={error} onChange={handleFormatJson}/>
            </div>
        </React.Fragment>
    );
};

export default JsonFormatter;