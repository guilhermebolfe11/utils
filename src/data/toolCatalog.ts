import type { IconType } from "react-icons";
import { BiTransfer } from "react-icons/bi";
import { GiPerspectiveDiceSixFacesRandom } from "react-icons/gi";
import { MdFormatAlignCenter } from "react-icons/md";
import { VscDiff, VscTools } from "react-icons/vsc";
import type { Locale } from "@/i18n/routing";

export interface ToolDefinition {
    name: string;
    namePtBr: string;
    path: string;
    keywords: string[];
    icon: IconType;
    category: string;
    description: string;
    descriptionPtBr: string;
    sitemapPriority: number;
    popular?: boolean;
}

export interface ToolCategory {
    id: string;
    title: string;
    menuLabel: string;
    description: string;
    color: string;
    icon: IconType;
    tools: ToolDefinition[];
}

export const toolCategories: ToolCategory[] = [
    {
        id: "formatter",
        title: "Formatters",
        menuLabel: "Formatter",
        description: "Format and validate your data",
        color: "blue",
        icon: MdFormatAlignCenter,
        tools: [
            {
                name: "JSON Formatter",
                path: "/formatter/json",
                keywords: ["json", "format", "formatador", "pretty", "beautify"],
                icon: MdFormatAlignCenter,
                category: "formatter",
                description: "Format and validate JSON",
                namePtBr: "Formatador de JSON",
                descriptionPtBr: "Formate e valide dados JSON",
                sitemapPriority: 0.9,
                popular: true,
            },
        ],
    },
    {
        id: "generator",
        title: "Generators",
        menuLabel: "Generator",
        description: "Generate fake data quickly",
        color: "purple",
        icon: GiPerspectiveDiceSixFacesRandom,
        tools: [
            {
                name: "UUID Generator",
                path: "/generator/uuid",
                keywords: ["uuid", "generator", "gerador", "id", "unique"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate unique IDs",
                namePtBr: "Gerador de UUID",
                descriptionPtBr: "Gere identificadores únicos",
                sitemapPriority: 0.9,
                popular: true,
            },
            {
                name: "DateTime Generator",
                path: "/generator/date-time",
                keywords: ["datetime", "date", "time", "data", "hora", "timestamp"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate and inspect date and time values",
                namePtBr: "Gerador de data e hora",
                descriptionPtBr: "Gere e consulte valores de data e hora",
                sitemapPriority: 0.8,
            },
            {
                name: "Lorem Ipsum Generator",
                path: "/generator/lorem",
                keywords: ["lorem", "ipsum", "text", "placeholder"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate placeholder text",
                namePtBr: "Gerador de Lorem Ipsum",
                descriptionPtBr: "Gere textos de preenchimento",
                sitemapPriority: 0.8,
                popular: true,
            },
            {
                name: "Person Generator",
                path: "/generator/person",
                keywords: ["person", "pessoa", "name", "nome", "fake"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate fake person data",
                namePtBr: "Gerador de pessoas fictícias",
                descriptionPtBr: "Gere dados fictícios de pessoas",
                sitemapPriority: 0.7,
            },
            {
                name: "Company Generator",
                path: "/generator/company",
                keywords: ["company", "empresa", "business", "fake"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate fake company data",
                namePtBr: "Gerador de empresas fictícias",
                descriptionPtBr: "Gere dados fictícios de empresas",
                sitemapPriority: 0.7,
            },
            {
                name: "Address Generator",
                path: "/generator/address",
                keywords: ["address", "endereço", "location", "fake"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate fake address data",
                namePtBr: "Gerador de endereços fictícios",
                descriptionPtBr: "Gere dados fictícios de endereços",
                sitemapPriority: 0.7,
            },
            {
                name: "Internet Data Generator",
                path: "/generator/internet",
                keywords: ["internet", "email", "url", "ip", "password"],
                icon: GiPerspectiveDiceSixFacesRandom,
                category: "generator",
                description: "Generate fake internet data",
                namePtBr: "Gerador de dados de internet",
                descriptionPtBr: "Gere e-mails, URLs, IPs e senhas fictícias",
                sitemapPriority: 0.7,
            },
        ],
    },
    {
        id: "parser",
        title: "Parsers",
        menuLabel: "Parser",
        description: "Convert between formats",
        color: "green",
        icon: BiTransfer,
        tools: [
            {
                name: "JSON to YAML Converter",
                path: "/parser/json-to-yml",
                keywords: ["json", "yml", "yaml", "converter", "parse", "yml to json", "yaml to json"],
                icon: BiTransfer,
                category: "parser",
                description: "Convert JSON and YAML",
                namePtBr: "Conversor de JSON para YAML",
                descriptionPtBr: "Converta dados entre JSON e YAML",
                sitemapPriority: 0.8,
            },
            {
                name: "JSON to TOON Converter",
                path: "/parser/json-to-toon",
                keywords: ["json", "toon", "converter", "parse", "toon to json"],
                icon: BiTransfer,
                category: "parser",
                description: "Convert JSON and TOON",
                namePtBr: "Conversor de JSON para TOON",
                descriptionPtBr: "Converta dados entre JSON e TOON",
                sitemapPriority: 0.7,
            },
            {
                name: "Base64 Encoder/Decoder",
                path: "/parser/base64",
                keywords: ["base64", "encode", "decode", "converter", "codificar", "decodificar"],
                icon: BiTransfer,
                category: "parser",
                description: "Encode and decode Base64",
                namePtBr: "Codificador e decodificador Base64",
                descriptionPtBr: "Codifique e decodifique texto em Base64",
                sitemapPriority: 0.9,
            },
            {
                name: "URL Encoder/Decoder",
                path: "/parser/url",
                keywords: ["url", "encode", "decode", "converter", "codificar", "decodificar", "uri", "encodeURIComponent"],
                icon: BiTransfer,
                category: "parser",
                description: "Encode and decode URLs",
                namePtBr: "Codificador e decodificador de URL",
                descriptionPtBr: "Codifique e decodifique componentes de URL",
                sitemapPriority: 0.8,
            },
            {
                name: "Hash Generator (MD5/SHA)",
                path: "/parser/hash",
                keywords: ["hash", "md5", "sha", "sha1", "sha256", "sha512", "checksum", "crypto", "encryption"],
                icon: BiTransfer,
                category: "parser",
                description: "Generate hashes from text",
                namePtBr: "Gerador de hash",
                descriptionPtBr: "Gere hashes de texto com algoritmos SHA",
                sitemapPriority: 0.9,
            },
        ],
    },
    {
        id: "tools",
        title: "Tools",
        menuLabel: "Tools",
        description: "Useful utilities",
        color: "orange",
        icon: VscTools,
        tools: [
            {
                name: "Diff Checker",
                path: "/tools/diff",
                keywords: ["diff", "tools", "compare", "comparison", "diferença", "comparar"],
                icon: VscDiff,
                category: "tools",
                description: "Compare text differences",
                namePtBr: "Comparador de texto",
                descriptionPtBr: "Compare diferenças entre textos",
                sitemapPriority: 0.8,
                popular: true,
            },
        ],
    },
];

export const allTools = toolCategories.flatMap((category) => category.tools);

const toolCategoryLabels: Record<string, Record<Locale, string>> = {
    formatter: { en: "Formatters", "pt-br": "Formatadores" },
    generator: { en: "Generators", "pt-br": "Geradores" },
    parser: { en: "Parsers", "pt-br": "Conversores" },
    tools: { en: "Tools", "pt-br": "Ferramentas" },
};

export function localizeTool(locale: Locale, tool: ToolDefinition): ToolDefinition {
    return {
        ...tool,
        name: locale === "pt-br" ? tool.namePtBr : tool.name,
        description: locale === "pt-br" ? tool.descriptionPtBr : tool.description,
        category: toolCategoryLabels[tool.category][locale],
    };
}
