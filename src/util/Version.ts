import { isString, UInt } from ".";

export type Version = `${UInt}.${UInt}${`.${UInt}` | ""}`;

export function isVersion(val: unknown): val is Version {
    return isString(val) && /^\d+\.\d+(\.\d+)?$/.test(val);
}