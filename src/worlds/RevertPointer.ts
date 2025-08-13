import { isUInt, UInt } from "../util";

export type RevertPointer = UInt;

export function isRevertPointer(val: unknown): val is RevertPointer {
    return isUInt(val);
}