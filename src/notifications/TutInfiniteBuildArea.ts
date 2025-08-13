import { isTimeCount, TimeCount } from "./TimeCount";

export type TutInfiniteBuildArea = TimeCount;

export function isTutInfiniteBuildArea(val: unknown): val is TutInfiniteBuildArea {
    return isTimeCount(val);
}   