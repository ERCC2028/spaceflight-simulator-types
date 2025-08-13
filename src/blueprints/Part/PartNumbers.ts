import { Guard, isObject, isUFloat, isUnitInterval, UFloat, UnitInterval } from "../../util"
import { isTemperature, Temperature } from "./Temperature";

export interface PartNumbers {
    animation_state: UFloat;
    capsule_temp: Temperature
    deploy_state: UFloat;
    extra: UnitInterval; // UFloat ??? Float ??? 
    force_multiplier: UnitInterval;
    force_percent: UnitInterval;
    fuel_percent: UnitInterval;
    height: UFloat;
    height_max: UFloat;
    sep_force_multiplier: UnitInterval;
    sequence: 0.0; // ???
    shield_temp: Temperature;
    size: UFloat;
    state: UFloat;
    state_target: UFloat;
    temperature: Temperature;
    width: UFloat;
    width_a: UFloat;
    width_b: UFloat;
    width_original: UFloat;
}

const guards: Record<keyof PartNumbers, Guard<any>> = {
    animation_state: isUFloat,
    capsule_temp: isTemperature,
    deploy_state: isUFloat,
    extra: isUnitInterval,
    force_multiplier: isUnitInterval,
    force_percent: isUnitInterval,
    fuel_percent: isUnitInterval,
    height: isUFloat,
    height_max: isUFloat,
    sep_force_multiplier: isUnitInterval,
    sequence: (val): val is 0.0 => val === 0.0,
    shield_temp: isTemperature,
    size: isUFloat,
    state: isUFloat,
    state_target: isUFloat,
    temperature: isTemperature,
    width: isUFloat,
    width_a: isUFloat,
    width_b: isUFloat,
    width_original: isUFloat
}

export function isPartialPartNumbers(val: unknown): val is Partial<PartNumbers> {
    if (!isObject<Partial<PartNumbers>>(val))
        return false;

    for (const property in val) 
        if (!guards[property as keyof PartNumbers](val[property as keyof PartNumbers]))
            return false;

    return true;
}