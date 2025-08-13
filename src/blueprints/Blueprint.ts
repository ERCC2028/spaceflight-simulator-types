import { Float, Angle, XYCoordinates, isObject, isFloat, isAngle, isXYCoordinates, isBoolean, isArray } from "../util";
import { Part, Stage, isPart, isStage } from ".";

export interface Blueprint {
    center: Float;
    parts: Part[];
    stages: Stage[];
    rotation: Angle;
    offset: XYCoordinates;
    interiorView: boolean;
}

export function isBlueprint(val: unknown): val is Blueprint {
    return (
        isObject<Blueprint>(val) &&
        isFloat(val.center) &&
        isArray(val.parts, isPart) &&
        isArray(val.stages, isStage) &&
        isAngle(val.rotation) &&
        isXYCoordinates(val.offset) &&
        isBoolean(val.interiorView)
    );
}