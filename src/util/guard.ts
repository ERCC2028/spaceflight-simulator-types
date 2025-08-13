export type Guard<T> = (val: unknown) => val is T;

export function isString(val: unknown): val is string {
    return typeof val === "string";
}

export type Float = number;

export function isFloat(val: unknown): val is Float {
    return typeof val === "number";
}

export type Int = number;

export function isInt(val: unknown): val is Int {
    return Number.isInteger(val);
}

export type UFloat = number;

export function isUFloat(val: unknown): val is UFloat {
    return typeof val === "number" && val >= 0;
}

export type UInt = number;

export function isUInt(val: unknown): val is UInt {
    return isInt(val) && val >= 0;
}

export type UnitInterval = number;

export function isUnitInterval(val: unknown): val is UnitInterval {
    return isUFloat(val) && val <= 1;
}

export type Angle = number;

export function isAngle(val: unknown): val is Angle {
    return isFloat(val); // TODO
}

export function isBoolean(val: unknown): val is boolean {
    return typeof val === "boolean";
}

export function isNull(val: unknown): val is null {
    return val === null;
}

export function isUndefined(val: unknown): val is undefined {
    return val === undefined;
}

export function isObject<T extends object>(val: unknown): val is T {
    return val !== null && typeof val === "object";
}

export function isNullableObject(val: unknown): val is Object | null {
    return typeof val === "object";
}

export function isArray<T>(val: unknown, isT: Guard<T>): val is T[] {
    return Array.isArray(val) && val.every(isT);
}

export function isInEnum<E extends string | number>(val: unknown, enumeration: { [key: string]: number | string }): val is E {
    return Object.values(enumeration).includes(val as any);
}