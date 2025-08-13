import { isBoolean, isObject } from "../../util/guard";

export interface PlanetAchievementData {
    Landed: boolean;
    Takeoff: boolean;
    Atmosphere: boolean;
    Orbit: boolean;
    Crash: boolean;
}

export function isPlanetAchievementData(val: unknown): val is PlanetAchievementData {
    return (
        isObject<PlanetAchievementData>(val) &&
        isBoolean(val.Landed) &&
        isBoolean(val.Takeoff) &&
        isBoolean(val.Atmosphere) &&
        isBoolean(val.Orbit) &&
        isBoolean(val.Crash)
    );
}