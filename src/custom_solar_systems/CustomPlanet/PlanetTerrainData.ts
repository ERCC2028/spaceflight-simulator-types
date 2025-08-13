import { DifficultyScale, isDifficultyScale } from "./util";
import { isXYCoordinates, XYCoordinates } from "../../util/coordinates";
import { Angle, Float, isAngle, isArray, isBoolean, isObject, isString, isUFloat, isUnitInterval, UFloat, UnitInterval } from "../../util/guard";

export interface PlanetTerrainData {
    TERRAIN_TEXTURE_DATA: PlanetTerrainData.TerrainTextureData;
    terrainFormulaDifficulties: DifficultyScale<PlanetTerrainData.TerrainFormula[]>;
    textureFormula: PlanetTerrainData.TerrainFormula[];
    verticeSize: UFloat;
    collider: boolean;
    flatZones: PlanetTerrainData.FlatZone[];
}

export function isPlanetTerrainData(val: unknown): val is PlanetTerrainData {
    return (
        isObject<PlanetTerrainData>(val) &&
        PlanetTerrainData.isTerrainTextureData(val.TERRAIN_TEXTURE_DATA) &&
        isDifficultyScale(val.terrainFormulaDifficulties, (val): val is PlanetTerrainData.TerrainFormula[] => isArray(val, PlanetTerrainData.isTerrainFormula)) &&
        isArray(val.textureFormula, PlanetTerrainData.isTerrainFormula) &&
        isUFloat(val.verticeSize) &&
        isBoolean(val.collider) &&
        isArray(val.flatZones, PlanetTerrainData.isFlatZone)
    );
}

export namespace PlanetTerrainData {
    export interface TerrainTextureData {
        planetTexture: string;
        planetTextureCutout: UFloat; // UnitInterval ???
        surfaceTexture_A: string;
        surfaceTextureSize_A: XYCoordinates<UFloat | -1>;
        surfaceTexture_B: string;
        surfaceTextureSize_B: XYCoordinates<UFloat | -1>;
        terrainTexture_C: string;
        terrainTextureSize_C: XYCoordinates<UFloat | -1>;
        surfaceLayerSize: UFloat;
        minFade: UnitInterval;
        maxFade: UnitInterval;
        shadowIntensity: UFloat;
        shadowHeight: UFloat;
    }

    function isUFloatOrMinus1(val: unknown): val is UFloat | -1 {
        return isUFloat(val) || val === -1
    }

    export function isTerrainTextureData(val: unknown): val is TerrainTextureData {
        return (
            isObject<TerrainTextureData>(val) &&
            isString(val.planetTexture) &&
            isUFloat(val.planetTextureCutout) &&
            isString(val.surfaceTexture_A) &&
            isXYCoordinates(val.surfaceTextureSize_A, isUFloatOrMinus1) &&
            isString(val.surfaceTexture_B) &&
            isXYCoordinates(val.surfaceTextureSize_B, isUFloatOrMinus1) &&
            isString(val.terrainTexture_C) &&
            isXYCoordinates(val.terrainTextureSize_C, isUFloatOrMinus1) &&
            isUFloat(val.surfaceLayerSize) &&
            isUnitInterval(val.minFade) &&
            isUnitInterval(val.maxFade) &&
            isUFloat(val.shadowIntensity) &&
            isUFloat(val.shadowHeight)
        );
    }

    type S = "" | " ";
    export type TerrainFormula = `${S}${string}${S}=${S}AddHeightMap${S}(${S}${string}${S},${S}${UFloat}${S},${S}${Float}${"" | `${S},${S}${string}${"" | `${S},${S}${string}`}`}${S})${S}`;

    export function isTerrainFormula(val: unknown): val is TerrainFormula {
        return isString(val) && /^\s*\w+\s*=\s*AddHeightMap\s*\(\s*[^\/:,]+\s*,\s*\d*(\.\d+)*\s*,\s*-?\d*(\.\d+)*\s*(,\s*[^\/:,]+\s*)?(,\s*[^\/:,]+\s*)?\)$/.test(val);
    }

    export interface FlatZone {
        height: UFloat;
        angle: Angle;
        width: UFloat;
        transition: UFloat;
    }

    export function isFlatZone(val: unknown): val is FlatZone {
        return (
            isObject<FlatZone>(val) &&
            isUFloat(val.height) &&
            isAngle(val.angle) &&
            isUFloat(val.width) &&
            isUFloat(val.transition)
        );
    }
}
