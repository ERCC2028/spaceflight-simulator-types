import { isBoolean, isInEnum, isObject, isString } from "../util";

export type LanguageSettings = {
    name: DefaultLanguagesLike;
    custom: false;
} | {
    name: string;
    custom: true;
};

export function isLanguageSettings(val: unknown): val is LanguageSettings {
    return (
        isObject<LanguageSettings>(val) &&
        isBoolean(val.custom) &&
        (val.custom
            ? isString(val.name)
            : isDefaultLanguages(val.name)
        )
    );
}

export enum DefaultLanguages {
    ENGLISH = "English",
    SPANISH = "Spanish",
    FRENCH = "French",
    BRAZILIAN = "Brazilian",
    ITALIAN = "Italian",
    GERMAN = "German",
    DUTCH = "Dutch",
    POLISH = "Polish",
    RUSSIAN = "Russian",
    TURKISH = "Turkish",
    HINDI = "Hindi",
    MALAY = "Malay",
    INDONESIAN = "Indonesian",
    KOREAN = "Korean",
    JAPANESE = "Japanese",
    CHINESE = "Chinese"
}

export type DefaultLanguagesLike = `${DefaultLanguages}`;

export function isDefaultLanguages(val: unknown): val is DefaultLanguages {
    return isInEnum<DefaultLanguages>(val, DefaultLanguages);
}