'use client';

import React, {useState} from "react";
import { faker } from '@faker-js/faker'
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const options = [
    {
        key: "firstName",
        label: "generator.firstName",
        generate: () => faker.person.firstName(),
    },
    {
        key: "lastName",
        label: "generator.lastName",
        generate: () => faker.person.lastName(),
    },
    {
        key: "fullName",
        label: "generator.fullName",
        generate: () => faker.person.fullName(),
    },
    {
        key: "jobTitle",
        label: "generator.jobTitle",
        generate: () => faker.person.jobTitle(),
    }
] as const;

const PersonGenerator: React.FC = () => {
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

export default PersonGenerator;