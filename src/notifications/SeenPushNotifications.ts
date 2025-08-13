import { isArray, isUInt, UInt } from "../util";

export type SeenPushNotifications = UInt[];

export function isSeenPushNotifications(val: unknown): val is SeenPushNotifications {
    return isArray(val, isUInt);
}   