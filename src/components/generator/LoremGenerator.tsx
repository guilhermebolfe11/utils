'use client';

import React, {useState} from "react";
import { faker } from '@faker-js/faker'
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const options = [
    {
        key: "word",
        label: "generator.word",
        generate: () => faker.lorem.word(),
    },
    {
        key: "text",
        label: "generator.text",
        generate: () => faker.lorem.text(),
    },
    {
        key: "lines",
        label: "generator.lines",
        generate: () => faker.lorem.lines(3),
    },
    {
        key: "slug",
        label: "generator.slug",
        generate: () => faker.lorem.slug(),
    },
    {
        key: "sentence",
        label: "generator.sentence",
        generate: () => faker.lorem.sentence(),
    },
] as const;

const LoremGenerator: React.FC = () => {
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

export default LoremGenerator;