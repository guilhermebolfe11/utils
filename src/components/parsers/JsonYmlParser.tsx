'use client';

import React, {useState, useRef, useEffect} from "react";
import TextArea from "@/components/common/TextArea";
import Label from "@/components/common/Label";
import yaml from "js-yaml";
import {IoCopyOutline, IoSwapHorizontal} from "react-icons/io5";
import { useTranslate } from "@/i18n/LocaleProvider";


const JsonYmlParser: React.FC = () => {
    const t = useTranslate();
    const [original, setOriginal] = useState("");
    const [parsed, setParsed] = useState("");
    const [error, setError] = useState(false);
    const [copyText, setCopyText] = useState(t("common.copy"));
    const [toJson, setToJson] = useState(true);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const toggleMode = () => {
        setToJson(!toJson);
        setOriginal(parsed);
        setParsed(original);
        setError(false);
    };


    function handleOriginalChangeToYml(value: string) {
        setOriginal(value);
        try {
            const jsonObject = JSON.parse(value);
            const ymlString = yaml.dump(jsonObject);
            setParsed(ymlString);
            setError(false);
        } catch (error) {
            setError(true);
        }
    }

    function handleOriginalChangeToJson(value: string) {
        setOriginal(value);
        try {
            const obj = yaml.load(value);
            const json= JSON.stringify(obj, null, 4);
            setParsed(json);
            setError(false);
        } catch (error) {
            setError(true);
        }
    }

    const copyValue = () => {
        navigator.clipboard.writeText(parsed).then(() => {
            setCopyText(t("common.copied"));
            timerRef.current = setTimeout(() => setCopyText(t("common.copy")), 2000);
        }).catch(() => { /* clipboard access denied */ });
    };

    return (
        <React.Fragment>
            <div className="flex gap-2 mb-4">
                <button
                    onClick={copyValue}
                    disabled={!parsed || error}
                    className="inline-flex cursor-pointer items-center gap-1 py-3 pl-3.5 pr-3 text-sm font-medium text-gray-700 dark:border-gray-800 dark:text-gray-400"
                >
                    <IoCopyOutline />
                    <div>{copyText}</div>
                </button>
                <button
                    onClick={toggleMode}
                    className="inline-flex cursor-pointer items-center gap-1 py-3 pl-3.5 pr-3 text-sm font-medium text-gray-700 dark:border-gray-800 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                    <IoSwapHorizontal />
                    <div>{toJson ? "YAML" : "JSON"}</div>
                </button>
            </div>
            <div className="flex gap-4">
                <div className="flex-1">
                    <Label>{toJson ? "YAML" : "JSON"}</Label>
                    <TextArea
                        value={original}
                        className="h-[70vh] w-full"
                        error={error}
                        onChange={toJson ? handleOriginalChangeToJson: handleOriginalChangeToYml}
                        placeholder={toJson ? t("parser.inputYaml") : t("parser.inputJson")}
                    />
                </div>

                <div className="flex-1">
                    <Label>{!toJson ? "YAML" : "JSON"}</Label>
                    <TextArea value={parsed} className="h-[70vh] w-full" error={error}/>
                </div>
            </div>
        </React.Fragment>
    );
};

export default JsonYmlParser;