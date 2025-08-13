import { isTimeCount, TimeCount } from "./TimeCount";

export type WhatIsDevelpmentMenu = TimeCount;

export function isWhatIsDevelpmentMenu(val: unknown): val is WhatIsDevelpmentMenu {
    return isTimeCount(val);
}   