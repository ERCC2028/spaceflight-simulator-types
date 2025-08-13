import { isUInt, UInt } from "../util";

export type SaleFullBundleSale33 = UInt;

export function isSaleFullBundleSale33(val: unknown): val is SaleFullBundleSale33 {
    return isUInt(val);
}   