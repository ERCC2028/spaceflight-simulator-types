import { Angle, isAngle, isObject, isString } from "../../util/guard";

export interface PlanetLandmark {
    name: string;
    angle: Angle;
    startAngle: Angle;
    endAngle: Angle;
}

export function isPlanetLandmark(val: unknown): val is PlanetLandmark {
    return (
        isObject<PlanetLandmark>(val) &&
        isString(val.name) &&
        isAngle(val.angle) &&
        isAngle(val.startAngle) &&
        isAngle(val.endAngle)
    );
}