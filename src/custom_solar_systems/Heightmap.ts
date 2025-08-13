import { isArray, isFloat, isObject } from "../util/guard";

export interface Heightmap {
    points: number[];
}

export function isHeightmap(val: unknown): val is Heightmap {
    return (
        isObject<Heightmap>(val) &&
        isArray(val.points, isFloat)
    )
}