import { join } from "path";
import { isArray, isInEnum, isObject, isUFloat, UFloat } from "../util";

export interface CareerState {
    funds: UFloat;
    unlocked_Parts: CareerPartLike[];
    unlocked_Upgrades: CareerUpgradeLike[];
}

export function isCareerState(val: unknown): val is CareerState {
    return (
        isObject<CareerState>(val) &&
        isUFloat(val.funds) &&
        isArray(val.unlocked_Parts, isCareerPart) &&
        isArray(val.unlocked_Upgrades, isCareerUpgrade)
    );
}

export enum CareerPart {
    HEAT_SHIELD = "Heat Shield_0_0",
    ENGINE_VALIANT = "Engine Valiant_0_0"
}

export type CareerPartLike = `${CareerPart}`;

export function isCareerPart(val: unknown): val is CareerPart {
    return isInEnum<CareerPart>(val, CareerPart);
}

export enum CareerUpgrade {
    STAGING = "Staging",
    SIDE_BOOSTERS = "Side Boosters 1",
    LIQUIDS = "Liquids 1",
    LANDING = "Landing",
    POWERFUL_ROCKETRY = "Powerful Rocketry"
}

export type CareerUpgradeLike = `${CareerUpgrade}`;

export function isCareerUpgrade(val: unknown): val is CareerUpgrade {
    return isInEnum<CareerUpgrade>(val, CareerUpgrade);
}