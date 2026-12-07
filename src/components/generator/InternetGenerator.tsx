'use client';

import React, {useState} from "react";
import { faker } from '@faker-js/faker'
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const options = [
    {
        key: "ip",
        label: "generator.ipAddress",
        generate: () => faker.internet.ip(),
    },
    {
        key: "url",
        label: "generator.url",
        generate: () => faker.internet.url(),
    },
    {
        key: "email",
        label: "generator.email",
        generate: () => faker.internet.email(),
    },
    {
        key: "password",
        label: "generator.password",
        generate: () => faker.internet.password(),
    },
    {
        key: "username",
        label: "generator.username",
        generate: () => faker.internet.username(),
    },
    {
        key: "emoji",
        label: "generator.emoji",
        generate: () => faker.internet.emoji(),
    },
    {
        key: "phoneNumber",
        label: "generator.phoneNumber",
        generate: () => faker.phone.number(),
    }
] as const;

const InternetGenerator: React.FC = () => {
    const t = useTranslate();
    const [values, setValues] = useState(() =>
        Object.fromEntries(options.map(opt => [opt.key, opt.generate()]))
    );

    const handleGenerate = (key: string, generate: () => string) => {
        setValues(prev => ({ ...prev, [key]: generate() }));
    };

    return (
        <div>
            {options.map(opt => (
                <CopyText
                    key={opt.key}
                    value={values[opt.key]}
                    label={t(opt.label)}
                    generateValue={() => handleGenerate(opt.key, opt.generate)}
                />
            ))}
        </div>
    );
};

export default InternetGenerator;