import { isObject, isUInt, UInt } from "../util";

export interface ActiveSale {
    [key: string]: UInt
}

export function isActiveSale(val: unknown): val is ActiveSale {
    return (
        isObject<ActiveSale>(val) &&
        Object.values(val).every(isUInt)
    );
}