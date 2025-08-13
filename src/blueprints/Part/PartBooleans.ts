import { isBoolean, isObject } from "../../util";

export interface PartBooleans {
    adapt_to_tank: boolean;
    auto_detach: boolean;
    detach_edge: boolean;
    engine_on: boolean;
    gimbal_on: boolean;
    heat_on__for_creative_use: boolean;
    heat_on__for_creative_use_v2: boolean;
    interstage: boolean;
    occupied_a: boolean;
    primed: boolean;
    wheel_on: boolean;
}

export function isPartialPartBooleans(val: unknown): val is Partial<PartBooleans> {
    return (
        isObject<Partial<PartBooleans>>(val) &&
        Object.values(val).every(isBoolean)
    );
}