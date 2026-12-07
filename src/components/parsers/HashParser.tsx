'use client';

import React, {useState, useRef, useEffect} from "react";
import TextArea from "@/components/common/TextArea";
import Label from "@/components/common/Label";
import {IoCopyOutline} from "react-icons/io5";
import { useTranslate } from "@/i18n/LocaleProvider";



const HashParser: React.FC = () => {
    const t = useTranslate();
    const [input, setInput] = useState("");
    const [sha1Hash, setSha1Hash] = useState("");
    const [sha256Hash, setSha256Hash] = useState("");
    const [sha384Hash, setSha384Hash] = useState("");
    const [sha512Hash, setSha512Hash] = useState("");
    const [copyText, setCopyText] = useState<Record<string, string>>({
        sha1: t("common.copy"),
        sha256: t("common.copy"),
        sha384: t("common.copy"),
        sha512: t("common.copy"),
    });
    const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

    useEffect(() => {
        return () => {
            timersRef.current.forEach(clearTimeout);
        };
    }, []);

    // SHA hashing using Web Crypto API
    const sha = async (algorithm: 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512', str: string): Promise<string> => {
        const encoder = new TextEncoder();
        const data = encoder.encode(str);
        const hashBuffer = await crypto.subtle.digest(algorithm, data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const handleInputChange = async (value: string) => {
        setInput(value);

        if (!value) {
            setSha1Hash("");
            setSha256Hash("");
            setSha384Hash("");
            setSha512Hash("");
            return;
        }

        try {
            // Calculate SHA hashes
            const sha1Result = await sha('SHA-1', value);
            setSha1Hash(sha1Result);

            const sha256Result = await sha('SHA-256', value);
            setSha256Hash(sha256Result);

            const sha384Result = await sha('SHA-384', value);
            setSha384Hash(sha384Result);

            const sha512Result = await sha('SHA-512', value);
            setSha512Hash(sha512Result);
        } catch (error) {
            console.error('Error calculating hash:', error);
        }
    };

    const copyValue = (hashType: string, value: string) => {
        navigator.clipboard.writeText(value).then(() => {
            setCopyText(prev => ({ ...prev, [hashType]: t("common.copied") }));
            const timer = setTimeout(() => {
                setCopyText(prev => ({ ...prev, [hashType]: t("common.copy") }));
            }, 2000);
            timersRef.current.push(timer);
        }).catch(() => { /* clipboard access denied */ });
    };

    const HashOutput = ({ label, value, hashType }: { label: string; value: string; hashType: string }) => (
        <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
                <Label>{label}</Label>
                <button
                    onClick={() => copyValue(hashType, value)}
                    disabled={!value}
                    className="inline-flex cursor-pointer items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <IoCopyOutline />
                    <span>{copyText[hashType]}</span>
                </button>
            </div>
            <div className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-4 py-2.5 text-sm font-mono break-all">
                 <span className="text-gray-400">{value || t("hash.emptyResult")}</span>
            </div>
        </div>
    );

    return (
        <React.Fragment>
            <div className="mb-6">
                <Label>{t("hash.inputText")}</Label>
                <TextArea
                    value={input}
                    className="h-[30vh] w-full"
                    onChange={handleInputChange}
                    placeholder={t("hash.enterText")}
                />
            </div>

            <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-400 mb-4">{t("hash.results")}</h3>

                <HashOutput label="SHA-1 (160-bit)" value={sha1Hash} hashType="sha1" />
                <HashOutput label="SHA-256 (256-bit)" value={sha256Hash} hashType="sha256" />
                <HashOutput label="SHA-384 (384-bit)" value={sha384Hash} hashType="sha384" />
                <HashOutput label="SHA-512 (512-bit)" value={sha512Hash} hashType="sha512" />
            </div>

            <div className="mt-6 p-4 bg-warning-50 dark:bg-warning-900/10 border border-warning-200 dark:border-warning-800 rounded-lg">
                <p className="text-sm text-warning-700 dark:text-warning-400">
                    <strong>{t("hash.note")}</strong> {t("hash.warning")}
                </p>
            </div>
        </React.Fragment>
    );
};

export default HashParser;

