import { XYZCoordinates, isXYZCoordinates, Planet, isBoolean, isObject, isString, isUFloat, UFloat, UInt } from "../util";

export interface WorldState {
    worldTime: UFloat;
    timewarpPhase: TimewarpPhase;
    mapView: boolean;
    mapPosition: XYZCoordinates;
    mapAddress: Address;
    targetAddress: Address;
    playerAddress: Address;
    cameraDistance: UFloat;
}

export function isWorldState(val: unknown): val is WorldState {
    return (
        isObject<WorldState>(val) &&
        isUFloat(val.worldTime) &&
        isTimewarpPhase(val.timewarpPhase) &&
        isBoolean(val.mapView) &&
        isXYZCoordinates(val.mapPosition) &&
        isAddress(val.mapAddress) &&
        isAddress(val.targetAddress) &&
        isAddress(val.playerAddress) &&
        isUFloat(val.cameraDistance)
    );
}

export type TimewarpPhase = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export function isTimewarpPhase(val: unknown): val is TimewarpPhase {
    return (
        val === 0 ||
        val === 1 ||
        val === 2 ||
        val === 3 ||
        val === 4 ||
        val === 5 ||
        val === 6 ||
        val === 7 ||
        val === 8 ||
        val === 9 ||
        val === 10 ||
        val === 11
    );
}

export type Address = "null" | `Planet:${Planet}` | `Rocket:${UInt}`;

export function isAddress(val: unknown): val is Address {
    return isString(val) && (
        val === "null" ||
        val.startsWith("Planet:") ||
        /^Rocket:\d+$/.test(val)
    );
}