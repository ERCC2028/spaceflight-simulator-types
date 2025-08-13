import { isTimeCount, TimeCount } from "./TimeCount";

export type HighlyEngaged = TimeCount;

export function isHighlyEngaged(val: unknown): val is HighlyEngaged {
    return isTimeCount(val);
}