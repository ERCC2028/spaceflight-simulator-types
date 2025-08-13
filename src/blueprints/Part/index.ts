import { XYCoordinates, XYZCoordinates, Float, Angle, isObject, isString, isXYCoordinates, isXYZCoordinates, isFloat, isAngle, isUndefined, Planet } from "../../util";
import { isPartialPartNumbers, PartNumbers } from "./PartNumbers";
import { isPartialPartBooleans, PartBooleans } from "./PartBooleans";
import { PartTexture } from "./PartTexture";
import { PartBurns } from "./PartBurns";
import { Temperature, isTemperature } from "./Temperature";

export interface Part {
    n: string;
    p: XYCoordinates;
    o: XYZCoordinates<Float, Float, Angle>;
    t: Temperature;
    N?: Partial<PartNumbers>;
    B?: Partial<PartBooleans>;
    T?: PartTexture;
    burns?: PartBurns;
}

export function isPart(val: unknown): val is Part {
    return (
        isObject<Part>(val) &&
        isString(val.n) &&
        isXYCoordinates<Float>(val.p, isFloat) &&
        isXYZCoordinates(val.o, isFloat, isFloat, isAngle) &&
        isTemperature(val.t) &&
        (isUndefined(val.N) || isPartialPartNumbers(val.N)) &&
        (isUndefined(val.B) || isPartialPartBooleans(val.B))
    );
}

export namespace Part {
    export interface Base extends Part {
        n: "Base";
        N: Pick<PartNumbers,
            | "width"
            | "height"
            | "extra"
            | "fuel_percent"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface BaseSmall extends Part {
        n: "Base Small";
        N: Pick<PartNumbers,
            | "width"
            | "height"
            | "fuel_percent"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface Capsule extends Part {
        n: "Capsule";
        N: Pick<PartNumbers,
            | "temperature"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface Cone extends Part {
        n: "Cone";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface ConeRound extends Part {
        n: "Cone Round";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface ConeSide extends Part {
        n: "Cone Side";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface DockingPort extends Part {
        n: "Docking Port";
        N: Pick<PartNumbers,
            | "width"
            | "force_multiplier"
            | "sep_force_multiplier"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface EngineFrontier extends Part {
        n: "Engine Frontier";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface EngineHawk extends Part {
        n: "Engine Hawk";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface EngineKolibri extends Part {
        n: "Engine Kolibri";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface EngineTitan extends Part {
        n: "Engine Titan";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface EngineValiant extends Part {
        n: "Engine Valiant";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface BoosterTut1 extends Part {
        n: "Booster Tut 1";
        N: Pick<PartNumbers,
            | "width"
            | "height"
            | "fuel_percent"
        >;
        B: Pick<PartBooleans,
            | "primed"
            | "heat_on__for_creative_use"
        >;
        T?: undefined;
    }

    export interface BoosterTut3 extends Part {
        n: "Booster Tut 3";
        N: Pick<PartNumbers,
            | "width"
            | "height"
            | "fuel_percent"
        >;
        B: Pick<PartBooleans,
            | "primed"
            | "heat_on__for_creative_use"
        >;
        T?: undefined;
    }

    export interface EnginePeregrine extends Part {
        n: "Engine Peregrine";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface Fairing extends Part {
        n: "Fairing";
        N: Pick<PartNumbers,
            | "width_original"
            | "width_a"
            | "width_b"
            | "height"
            | "force_percent"
        >;
        B: Pick<PartBooleans,
            | "occupied_a"
            | "detach_edge"
            | "adapt_to_tank"
        >;
        T: PartTexture.Fairing;
    }

    export interface FairingCone extends Part {
        n: "Fairing Cone";
        N: Pick<PartNumbers,
            | "width_original"
            | "width"
            | "height"
            | "force_percent"
        >;
        B: Pick<PartBooleans,
            | "detach_edge"
            | "adapt_to_tank"
        >;
        T: PartTexture.FairingCone;
    }

    export interface FairingConeRound extends Part {
        n: "Fairing Cone Round";
        N: Pick<PartNumbers,
            | "force_percent"
            | "width_original"
            | "width"
        >;
        B: Pick<PartBooleans,
            | "detach_edge"
            | "adapt_to_tank"
        >;
        T: PartTexture.FairingCone;
    }

    export interface FuelTank extends Part {
        n: "Fuel Tank";
        N: Pick<PartNumbers,
            | "width_original"
            | "width_a"
            | "width_b"
            | "height"
            | "fuel_percent"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface HeatShield extends Part {
        n: "Heat Shield";
        N: Pick<PartNumbers,
            | "width_original"
            | "width"
            | "shield_temp"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface HeatShieldHollow extends Part {
        n: "Heat Shield Hollow";
        N: Pick<PartNumbers,
            | "width_original"
            | "width"
            | "shield_temp"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface LandingLeg extends Part {
        n: "Landing Leg";
        N: Pick<PartNumbers,
            | "state"
            | "state_target"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface LandingLegBig extends Part {
        n: "Landing Leg Big";
        N: Pick<PartNumbers,
            | "state"
            | "state_target"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface CapsuleNew extends Part {
        n: "CapsuleNew";
        N: Pick<PartNumbers,
            | "capsule_temp"
            | "shield_temp"
        >;
        B: Pick<PartBooleans,
            | "interstage"
        >;
        T?: undefined;
    }

    export interface PlaceholderBattery extends Part {
        n: "Placeholder Battery";
        N: Pick<PartNumbers,
            | "width"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface PlaceholderION extends Part {
        n: "Placeholder ION";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
        >;
        T?: undefined;
    }

    export interface PlaceholderRTG extends Part {
        n: "Placeholder RTG";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface Parachute extends Part {
        n: "Parachute";
        N: Pick<PartNumbers,
            | "deploy_state"
            | "animation_state"
            | "temperature"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface ParachuteSide extends Part {
        n: "Parachute Side";
        N: Pick<PartNumbers,
            | "deploy_state"
            | "animation_state"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface Probe extends Part {
        n: "Probe";
        N: Pick<PartNumbers,
            | "width"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface RCS extends Part {
        n: "RCS";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface AAdapter extends Part {
        n: "A Adapter";
        N: Pick<PartNumbers,
            | "fuel_percent"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface ABase extends Part {
        n: "A Base";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface ABulkhead extends Part {
        n: "A Bulkhead";
        N: Pick<PartNumbers,
            | "fuel_percent"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface AEngCenter extends Part {
        n: "A Eng Center";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use_v2"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface AEngSide extends Part {
        n: "A Eng Side";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use_v2"
            | "gimbal_on"
        >;
        T?: undefined;
    }

    export interface ALeftCover extends Part {
        n: "A Left Cover";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface ARightCover extends Part {
        n: "A Right Cover";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface ASeparator extends Part {
        n: "A Separator";
        N: Pick<PartNumbers,
            | "force_multiplier"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface ATank extends Part {
        n: "A Tank";
        N: Pick<PartNumbers,
            | "fuel_percent"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface REngine extends Part {
        n: "R Engine";
        N?: undefined;
        B: Pick<PartBooleans,
            | "engine_on"
            | "heat_on__for_creative_use"
        >;
        T?: undefined;
    }

    export interface RFuselage extends Part {
        n: "R Fuselage";
        N?: undefined;
        B?: undefined;
        T?: undefined;
    }

    export interface RSeparator extends Part {
        n: "R Separator";
        N: Pick<PartNumbers,
            | "width"
            | "width_b"
            | "height"
            | "force_multiplier"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface RTank extends Part {
        n: "R Tank";
        N: Pick<PartNumbers,
            | "fuel_percent"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface RACapsule extends Part {
        n: "RA Capsule";
        N: Pick<PartNumbers,
            | "deploy_state"
            | "animation_state"
            | "capsule_temp"
            | "shield_temp"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface RALES extends Part {
        n: "RA LES";
        N: Pick<PartNumbers,
            | "fuel_percent"
            | "sequence"
        >;
        B: Pick<PartBooleans,
            | "auto_detach"
        >;
        T?: undefined;
    }

    export interface RARetro extends Part {
        n: "RA Retro";
        N: Pick<PartNumbers,
            | "fuel_percent"
            | "sequence"
        >;
        B: Pick<PartBooleans,
            | "auto_detach"
        >;
        T?: undefined;
    }

    export interface Separator extends Part {
        n: "Separator";
        N: Pick<PartNumbers,
            | "width"
            | "width_b"
            | "height"
            | "height_max"
            | "force_percent"
        >;
        B?: undefined;
        T: PartTexture.Separator;
    }

    export interface SideFuselage extends Part {
        n: "Side Fuselage";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T: PartTexture.Body;
    }

    export interface SideSeparator extends Part {
        n: "Side Separator";
        N: Pick<PartNumbers,
            | "force_percent"
        >;
        B?: undefined;
        T: PartTexture.SideSeparator;
    }

    export interface SolarArray2 extends Part {
        n: "Solar Array 2";
        N: Pick<PartNumbers,
            | "state"
            | "state_target"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface SolarArray3 extends Part {
        n: "Solar Array 3";
        N: Pick<PartNumbers,
            | "state"
            | "state_target"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface Strut extends Part {
        n: "Strut";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface Strut2 extends Part {
        n: "Strut 2";
        N: Pick<PartNumbers,
            | "size"
        >;
        B?: undefined;
        T?: undefined;
    }

    export interface WheelBig extends Part {
        n: "Wheel Big";
        N?: undefined;
        B: Pick<PartBooleans,
            | "wheel_on"
        >;
        T?: undefined;
    }

    export interface WheelMedium extends Part {
        n: "Wheel Medium";
        N?: undefined;
        B: Pick<PartBooleans,
            | "wheel_on"
        >;
        T?: undefined;
    }
}

export * from "./PartBooleans";
export * from "./PartBurns";
export * from "./PartNumbers";
export * from "./PartTexture";
export * from "./Temperature";