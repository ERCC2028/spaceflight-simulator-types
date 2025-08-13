import { Planet } from "../../util/Planet";
import { isObject, isUFloat, isUnitInterval, UFloat, UnitInterval } from "../../util/guard";
import { isPlanet } from "../../util/Planet";
import { DifficultyScale, isDifficultyScale } from "./util";

export interface PlanetOrbitData {
    parent: Planet;
    semiMajorAxis: UFloat;
    smaDifficultyScale: DifficultyScale<UFloat>;
    eccentricity: UnitInterval;
    argumentOfPeriapsis: UFloat, // Float ???;
    direction: -1 | 0 | 1;
    multiplierSOI: UFloat;
    soiDifficultyScale: DifficultyScale<UFloat>;
}

export function isPlanetOrbitData(val: unknown): val is PlanetOrbitData {
    return (
        isObject<PlanetOrbitData>(val) &&
        isPlanet(val.parent) &&
        isUFloat(val.semiMajorAxis) &&
        isDifficultyScale(val.smaDifficultyScale, isUFloat) &&
        isUnitInterval(val.eccentricity) &&
        isUFloat(val.argumentOfPeriapsis) &&
        (val.direction === -1 || val.direction === 0 || val.direction === 1) &&
        isUFloat(val.multiplierSOI) &&
        isDifficultyScale(val.soiDifficultyScale, isUFloat)
    );
}