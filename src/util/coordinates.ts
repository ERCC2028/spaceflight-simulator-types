import { Float, Guard, isFloat, isObject, isUFloat, UFloat } from ".";

export interface XYCoordinates<N extends number = UFloat> {
    x: N;
    y: N;
}

export function isXYCoordinates<N extends number = Float>(val: unknown, isN: Guard<N> = isFloat as Guard<N>): val is XYCoordinates {
    return (
        isObject<XYCoordinates<N>>(val) &&
        isN(val.x) &&
        isN(val.y)
    );
}

export interface XYZCoordinates<
    X extends number = UFloat,
    Y extends number = UFloat,
    Z extends number = UFloat
> {
    x: X;
    y: Y;
    z: Z;
}

export function isXYZCoordinates<
    X extends number = Float,
    Y extends number = Float,
    Z extends number = Float
>(
    val: unknown,
    isX: Guard<X> = isFloat as Guard<X>,
    isY: Guard<Y> = isFloat as Guard<Y>,
    isZ: Guard<Z> = isFloat as Guard<Z>
): val is XYZCoordinates {
    return (
        isObject<XYZCoordinates<X, Y, Z>>(val) &&
        isX(val.x) &&
        isY(val.y) &&
        isZ(val.z)
    );
}