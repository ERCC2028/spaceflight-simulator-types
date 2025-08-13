import { isArray, isInEnum, isObject, isPlanet, isUInt, isUndefined, Planet, UInt } from "../util";

export type Achievements = Achievement[];

export function isAchievements(val: unknown): val is Achievements {
    return isArray(val, isAchievement);
}

export interface Achievement {
    type: AchievementTypeLike;
    value: UInt;
    planet?: Planet;
}

export function isAchievement(val: unknown): val is Achievement {
    return (
        isObject<Achievement>(val) &&
        isAchievementType(val.type) &&
        isUInt(val.value) &&
        (isUndefined(val.planet) || isPlanet(val.planet))
    )
}

export enum AchievementType {
    LANDING = 1,
    ACHIEVEMENT_2 = 2,
    ORBIT = 3,
    SOI = 4,
    ACHIEVEMENT_5 = 5,
    KARMAN = 6,
    HEIGHT = 7,
    REENTRY = 8
}

export type AchievementTypeLike = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export function isAchievementType(val: unknown): val is AchievementType {
    return isInEnum<AchievementType>(val, AchievementType);
}