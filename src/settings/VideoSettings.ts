import { isBoolean, isObject, isUnitInterval, UnitInterval } from "../util";

export interface VideoSettings {
    freeOrientation: boolean;
    fps: FPS;
    menuScale: UnitInterval;
    menuOpacity: UnitInterval;
    cameraShake: boolean;
    orbitLinesCount: OrbitLinesCount;
    FXAA: boolean;
}


export function isVideoSettings(val: unknown): val is VideoSettings {
    return (
        isObject<VideoSettings>(val) &&
        isFPS(val.fps) &&
        isUnitInterval(val.menuScale) &&
        isUnitInterval(val.menuOpacity) &&
        isBoolean(val.cameraShake) &&
        isOrbitLinesCount(val.orbitLinesCount) &&
        isBoolean(val.FXAA)
    );
}

export type FPS = 30 | 60 | 75 | 90 | 100 | 120 | 144;

export function isFPS(val: unknown): val is FPS {
    return (
        val === 30 ||
        val === 60 ||
        val === 75 ||
        val === 90 ||
        val === 100 ||
        val === 120 ||
        val === 144
    )
}

export type OrbitLinesCount = 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export function isOrbitLinesCount(val: unknown): val is OrbitLinesCount {
    return (
        val === 3 ||
        val === 4 ||
        val === 5 ||
        val === 6 ||
        val === 7 ||
        val === 8 ||
        val === 9 ||
        val === 10
    )
}