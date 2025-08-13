import { Angle, isAngle, isFloat, isObject, isUFloat, UFloat } from "../util/guard";
import { isPlanet, Planet } from "../util/Planet";

export interface SpaceCenterData {
    address: Planet;
    angle: Angle;
    position_LaunchPad: {
        horizontalPosition: number;
        height: UFloat;
    };
};

export function isSpaceCenterData(val: unknown): val is SpaceCenterData {
    return (
        isObject<SpaceCenterData>(val) &&
        isPlanet(val.address) &&
        isAngle(val.angle) &&
        isObject(val.position_LaunchPad) &&
        isFloat(val.position_LaunchPad.horizontalPosition) &&
        isUFloat(val.position_LaunchPad.height)
    );
}