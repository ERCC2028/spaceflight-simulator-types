import { Guard, isObject, isUndefined, isUnitInterval, UFloat, UnitInterval } from "../../util/guard";


export interface DifficultyScale<T> {
    Normal?: T;
    Hard?: T;
    Realistic?: T;
}

export function isDifficultyScale<T>(val: unknown, isT: Guard<T>): val is DifficultyScale<T> {
    return (
        isObject<DifficultyScale<T>>(val) &&
        (isUndefined(val.Normal) || isT(val.Normal)) &&
        (isUndefined(val.Hard) || isT(val.Hard)) &&
        (isUndefined(val.Realistic) || isT(val.Realistic))
    );
}

export interface Color {
    r: UnitInterval;
    g: UnitInterval;
    b: UnitInterval;
    a: UnitInterval;
}

export function isColor(val: unknown): val is Color {
    return (
        isObject<Color>(val) &&
        isUnitInterval(val.r) &&
        isUnitInterval(val.g) &&
        isUnitInterval(val.b) &&
        isUnitInterval(val.a)
    );
}