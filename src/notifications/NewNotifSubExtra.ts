import { isTimeCount, TimeCount } from "./TimeCount";

export type NewNotifSubExtra = TimeCount;

export function isNewNotifSubExtra(val: unknown): val is NewNotifSubExtra {
    return isTimeCount(val);
}