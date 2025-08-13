import { UFloat, isUFloat } from "../../util";


export type Temperature = UFloat | "-Infinity";

export function isTemperature(val: unknown): val is Temperature {
    return isUFloat(val) || val === "-Infinity";
}
