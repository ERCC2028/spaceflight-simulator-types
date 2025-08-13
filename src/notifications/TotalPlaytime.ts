import { isUInt, UInt } from "../util";

export type TotalPlaytime = UInt;

export function isTotalPlaytime(val: unknown): val is TotalPlaytime {
    return isUInt(val);
}   