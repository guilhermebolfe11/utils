'use client';

import React, {useState} from "react";
import { faker } from '@faker-js/faker'
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const options = [
    {
        key: "name",
        label: "generator.companyName",
        generate: () => faker.company.name(),
    },
    {
        key: "catchPhrase",
        label: "generator.catchPhrase",
        generate: () => faker.company.catchPhrase(),
    },
    {
        key: "buzzPhrase",
        label: "generator.buzzPhrase",
        generate: () => faker.company.buzzPhrase(),
    }
] as const;

const CompanyGenerator: React.FC = () => {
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

export default CompanyGenerator;