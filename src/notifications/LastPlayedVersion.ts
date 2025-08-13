import { isUInt, UInt } from "../util";

export type LastPlayedVersion = UInt;

export function isLastPlayedVersion(val: unknown): val is LastPlayedVersion {
    return isUInt(val);
}   