import { isTimeCount, TimeCount } from "./TimeCount";

export type TutBasicBuild = TimeCount;

export function isTutBasicBuild(val: unknown): val is TutBasicBuild {
    return isTimeCount(val);
}   