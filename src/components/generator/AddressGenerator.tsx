'use client';

import React, {useState} from "react";
import { faker } from '@faker-js/faker'
import CopyText from "@/components/common/CopyText";
import { useTranslate } from "@/i18n/LocaleProvider";

const options = [
    {
        key: "city",
        label: "generator.city",
        generate: () => faker.location.city(),
    },
    {
        key: "country",
        label: "generator.country",
        generate: () => faker.location.country(),
    },
    {
        key: "continent",
        label: "generator.continent",
        generate: () => faker.location.continent(),
    },
    {
        key: "street",
        label: "generator.street",
        generate: () => faker.location.street(),
    },
    {
        key: "streetAddress",
        label: "generator.streetAddress",
        generate: () => faker.location.streetAddress(),
    },
    {
        key: "zipCode",
        label: "generator.zipCode",
        generate: () => faker.location.zipCode(),
    }
] as const;

const AddressGenerator: React.FC = () => {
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

export default AddressGenerator;