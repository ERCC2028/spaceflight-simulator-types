import { isUInt, UInt } from "../util";

export type SaleFullBundleAutoSale = UInt;

export function isSaleFullBundleAutoSale(val: unknown): val is SaleFullBundleAutoSale {
    return isUInt(val);
}   