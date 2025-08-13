import { isUInt, UInt } from "../util";

export type SubscribedExtraTopic = UInt;

export function isSubscribedExtraTopic(val: unknown): val is SubscribedExtraTopic {
    return isUInt(val);
}   