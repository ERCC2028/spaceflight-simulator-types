import { Angle, Float, UnitInterval, UInt, isObject, isString, isAngle, isFloat, isBoolean, isUnitInterval, isUInt, Planet, XYCoordinates, isPlanet, isXYCoordinates, isArray } from "../util";
import { Part, Stage, isPart, isStage } from "../blueprints";
import { join } from "path";

export type Rockets = Rocket[];

export function isRockets(val: unknown): val is Rockets {
    return isArray(val, isRocket);
}

export interface Rocket {
    rocketName: string;
    location: Location;
    rotation: Angle;
    angularVelocity: Float;
    throttleOn: boolean;
    throttlePercent: UnitInterval;
    RCS: boolean;
    parts: Part[];
    joints: Joint[];
    stages: Stage[];
    staging_EditMode: boolean;
    branch: UInt;
}

export function isRocket(val: unknown): val is Rocket {
    return (
        isObject<Rocket>(val) &&
        isString(val.rocketName) &&
        isLocation(val.location) &&
        isAngle(val.rotation) &&
        isFloat(val.angularVelocity) &&
        isBoolean(val.throttleOn) &&
        isUnitInterval(val.throttlePercent) &&
        isBoolean(val.RCS) &&
        isArray(val.parts, isPart) &&
        isArray(val.joints, isJoint) &&
        isArray(val.stages, isStage) &&
        isBoolean(val.staging_EditMode)&&
        isUInt(val.branch)
    );
}

export interface Location {
    address: Planet;
    position: XYCoordinates;
    velocity: XYCoordinates;
}

export function isLocation(val: unknown): val is Location {
    return (
        isObject<Location>(val) &&
        isPlanet(val.address) &&
        isXYCoordinates(val.position) &&
        isXYCoordinates(val.velocity)
    );
}

export interface Joint {
    a: UInt;
    b: UInt;
}

export function isJoint(val: unknown): val is Joint {
    return (
        isObject<Joint>(val) &&
        isUInt(val.a) &&
        isUInt(val.b)
    );
}