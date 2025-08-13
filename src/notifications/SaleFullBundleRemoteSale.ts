import { isUInt, UInt } from "../util";

export type SaleFullBundleRemoteSale = UInt;

export function isSaleFullBundleRemoteSale(val: unknown): val is SaleFullBundleRemoteSale {
    return isUInt(val);
}   