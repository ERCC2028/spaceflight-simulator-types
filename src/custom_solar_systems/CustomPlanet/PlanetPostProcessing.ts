import { Float, isArray, isFloat, isObject, isUFloat, isUnitInterval, UFloat, UnitInterval } from "../../util/guard";

export interface PlanetPostProcessing {
    keys: PlanetPostProcessing.Key[];
}

export function isPlanetPostProcessing(val: unknown): val is PlanetPostProcessing {
    return (
        isObject<PlanetPostProcessing>(val) &&
        isArray(val.keys, PlanetPostProcessing.isKey)
    );
}

export namespace PlanetPostProcessing {
    export interface Key {
        height: UFloat;
        shadowIntensity: Float;
        starIntensity: UnitInterval;
        hueShift: UFloat;
        saturation: UFloat;
        contrast: UFloat;
        red: UFloat;
        green: UFloat;
        blue: UFloat;
    }

    export function isKey(val: unknown): val is Key {
        return (
            isObject<Key>(val) &&
            isUFloat(val.height) &&
            isFloat(val.shadowIntensity) &&
            isUnitInterval(val.starIntensity) &&
            isUFloat(val.hueShift) &&
            isUFloat(val.saturation) &&
            isUFloat(val.contrast) &&
            isUFloat(val.red) &&
            isUFloat(val.green) &&
            isUFloat(val.blue)
        );
    }
}