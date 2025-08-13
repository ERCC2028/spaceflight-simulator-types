import { isTimeCount, TimeCount } from "./TimeCount";

export type NewNotifSubVersion = TimeCount;

export function isNewNotifSubVersion(val: unknown): val is NewNotifSubVersion {
    return isTimeCount(val);
}