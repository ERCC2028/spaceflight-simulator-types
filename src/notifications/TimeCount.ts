import { isArray, isString, UInt } from "../util";

type TwoDigits = UInt;
type FourDigits = UInt;

export type TimeCount = "" | `${TwoDigits}/${TwoDigits}/${FourDigits} ${TwoDigits}:${TwoDigits}:${TwoDigits}|${UInt}`;

export function isTimeCount(val: unknown): val is TimeCount {
    return (
        isString(val) &&
        /^(\d\d\/\d\d\/\d\d\d\d \d\d:\d\d:\d\d\|\d+|)$/.test(val)
    );
}   