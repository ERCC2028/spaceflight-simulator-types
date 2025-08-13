import { isUInt, UInt } from "../util";

export type SaleSessionCount = UInt;

export function isSaleSessionCount(val: unknown): val is SaleSessionCount {
    return isUInt(val);
}   