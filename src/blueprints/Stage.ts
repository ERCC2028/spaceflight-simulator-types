import { isArray, isObject, isUInt, UInt } from "../util";

export interface Stage {
    stageId: UInt;
    partIndexes: UInt[];
}

export function isStage(val: unknown): val is Stage {
    return (
        isObject<Stage>(val) &&
        isUInt(val.stageId) &&
        isArray(val.partIndexes, isUInt)
    )
}