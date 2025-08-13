import { isBoolean, isObject } from "../util/guard";

export interface ImportSettings {
    includeDefaultPlanets: boolean;
    includeDefaultHeightmaps: boolean;
    includeDefaultTextures: boolean;
    hideStarsInAtmosphere: boolean;
}

export function isImportSettings(val: unknown): val is ImportSettings {
    return (
        isObject<ImportSettings>(val) &&
        isBoolean(val.includeDefaultPlanets) &&
        isBoolean(val.includeDefaultHeightmaps) &&
        isBoolean(val.includeDefaultTextures) &&
        isBoolean(val.hideStarsInAtmosphere)
    )
}