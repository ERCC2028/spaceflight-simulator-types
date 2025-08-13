import { isUInt, UInt } from "../util";

export type ActivePlaytime = UInt;

export function isActivePlaytime(val: unknown): val is ActivePlaytime {
    return isUInt(val);
}   