import { isTimeCount, TimeCount } from "./TimeCount";

export type TutLaunch = TimeCount;

export function isTutLaunch(val: unknown): val is TutLaunch {
    return isTimeCount(val);
}   