import { DifficultyScale, Color, isDifficultyScale, isColor } from "./util";
import { isBoolean, isObject, isUFloat, UFloat } from "../../util/guard";

export interface PlanetBaseData {
    radius: UFloat;
    radiusDifficultyScale: DifficultyScale<UFloat>;
    gravity: UFloat;
    gravityDifficultyScale: DifficultyScale<UFloat>;
    timewarpHeight: UFloat;
    velocityArrowsHeight: UFloat | -1000 | "NaN"; // number ???
    mapColor: Color;
    significant: boolean;
    rotateCamera: boolean;
}

export function isPlanetBaseData(val: unknown): val is PlanetBaseData {
    return (
        isObject<PlanetBaseData>(val) &&
        isUFloat(val.radius) &&
        isDifficultyScale(val.radiusDifficultyScale, isUFloat) &&
        isUFloat(val.gravity) &&
        isDifficultyScale(val.gravityDifficultyScale, isUFloat) &&
        isUFloat(val.timewarpHeight) &&
        (val.velocityArrowsHeight === -1000 || val.velocityArrowsHeight === "NaN" || isUFloat(val.velocityArrowsHeight)) &&
        isColor(val.mapColor) &&
        isBoolean(val.significant)
    );
}