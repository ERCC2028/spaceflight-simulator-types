import { DifficultyScale, isDifficultyScale } from "./util";
import { isObject, isUFloat, isUnitInterval, UFloat, UnitInterval } from "../../util/guard";

export interface PlanetAtmospherePhysicsData {
    height: UFloat;
    density: UFloat;
    curve: UFloat;
    curveScale: DifficultyScale<UFloat>;
    parachuteMultiplier: UFloat;
    upperAtmosphere: UnitInterval;
    heightDifficultyScale: DifficultyScale<UFloat>;
    shockwaveIntensity: UnitInterval; // PositiveNumber ???
    minHeatingVelocityMultiplier: UFloat;
}

export function isPlanetAtmospherePhysicsData(val: unknown): val is PlanetAtmospherePhysicsData {
    return (
        isObject<PlanetAtmospherePhysicsData>(val) &&
        isUFloat(val.height) &&
        isUFloat(val.density) &&
        isUFloat(val.curve) &&
        isDifficultyScale(val.curveScale, isUFloat) &&
        isUFloat(val.parachuteMultiplier) &&
        isUnitInterval(val.upperAtmosphere) &&
        isDifficultyScale(val.heightDifficultyScale, isUFloat) &&
        isUnitInterval(val.shockwaveIntensity) &&
        isUFloat(val.minHeatingVelocityMultiplier)
    );
}