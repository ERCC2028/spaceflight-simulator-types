import { Color, isColor } from "./util";
import { UInt, UFloat, UnitInterval, isObject, isUInt, Float, isUFloat, isString, isFloat, isUnitInterval, isArray } from "../../util/guard";

export interface PlanetAtmosphereVisualsData {
    GRADIENT: PlanetAtmosphereVisualsData.Gradient;
    CLOUDS: PlanetAtmosphereVisualsData.Clouds;
    FOG: PlanetAtmosphereVisualsData.Fog;
}

export function isPlanetAtmosphereVisualsData(val: unknown): val is PlanetAtmosphereVisualsData {
    return (
        isObject<PlanetAtmosphereVisualsData>(val) &&
        PlanetAtmosphereVisualsData.isGradient(val.GRADIENT) &&
        PlanetAtmosphereVisualsData.isClouds(val.CLOUDS) &&
        PlanetAtmosphereVisualsData.isFog(val.FOG)
    );
}

export namespace PlanetAtmosphereVisualsData {
    export interface Gradient {
        positionZ: UInt; // UFloat ???
        height: UFloat;
        texture: string;
    }

    export function isGradient(val: unknown): val is Gradient {
        return (
            isObject<Gradient>(val) &&
            isUInt(val.positionZ) &&
            isUFloat(val.height) &&
            isString(val.texture)
        );
    }

    export interface Clouds {
        texture: string;
        startHeight: Float; // UFloat | -1 ???
        width: UFloat | -1;
        height: UFloat | -1;
        alpha: UnitInterval;
        velocity: UFloat; // Float ???
    }

    export function isClouds(val: unknown): val is Clouds {
        return (
            isObject<Clouds>(val) &&
            isString(val.texture) &&
            isFloat(val.startHeight) &&
            (isUFloat(val.width) || val.width === -1) &&
            (isUFloat(val.height) || val.height === -1) &&
            isUnitInterval(val.alpha) &&
            isUFloat(val.velocity)
        );
    }

    export interface Fog {
        keys: FogKey[];
    }

    export function isFog(val: unknown): val is Fog {
        return (
            isObject<Fog>(val) &&
            isArray(val.keys, isFogKey)
        );
    }

    export interface FogKey {
        color: Color;
        distance: UFloat;
    }

    export function isFogKey(val: unknown): val is FogKey {
        return (
            isObject<FogKey>(val) &&
            isColor(val.color) &&
            isUFloat(val.distance)
        );
    }
}

