import { isUInt, UInt } from "../util";

export type DevelopmentUpdateSeen = UInt;

export function isDevelopmentUpdateSeen(val: unknown): val is DevelopmentUpdateSeen {
    return isUInt(val);
}   