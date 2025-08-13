import { isTimeCount, TimeCount } from "./TimeCount";

export type ConvertedPlanets = TimeCount;

export function isConvertedPlanets(val: unknown): val is ConvertedPlanets {
    return isTimeCount(val);
}   