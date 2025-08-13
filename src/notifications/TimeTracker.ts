import { isObject, isUInt, UInt } from "../util";

export interface TimeTracker {
    gameTimeSeconds: UInt;
    realTimeSeconds: UInt;
    sessionCount: UInt;
}

export function isTimeTracker(val: unknown): val is TimeTracker {
    return (
        isObject<TimeTracker>(val) &&
        isUInt(val.gameTimeSeconds) &&
        isUInt(val.realTimeSeconds) &&
        isUInt(val.sessionCount)
    );
}   

export namespace TimeTracker {
    export type FirstHasAnyExpansion = TimeTracker;
    export type FirstHasFullBundle = TimeTracker;
    export type FirstSeenShop = TimeTracker;
    export type LastSeenShop = TimeTracker;
    export type Playtime = TimeTracker;
}