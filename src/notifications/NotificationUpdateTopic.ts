import { isUInt, UInt } from "../util";

export type NotificationUpdateTopic = UInt;

export function isNotificationUpdateTopic(val: unknown): val is NotificationUpdateTopic {
    return isUInt(val);
}   