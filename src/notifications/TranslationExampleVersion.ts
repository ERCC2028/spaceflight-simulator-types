import { isVersion, Version } from "../util";

export type TranslationExampleVersion = Version;

export function isTranslationExampleVersion(val: unknown): val is TranslationExampleVersion {
    return isVersion(val);
}