import { isBoolean, isInEnum, isObject, isString, UFloat, UInt } from "../util";

export interface WorldSettings {
    solarSystem: {
        name: string;
    };
    mode: {
        mode: GameModeLike;
        allowQuicksaves: boolean;
    };
    difficulty: {
        difficulty: DifficultyLike;
    };
    playtime: {
        lastPlayedTime_Ticks: UInt;
        totalPlayTime_Seconds: UFloat;
    }
    cheats: {
        infiniteFuel: boolean;
        noAtmosphericDrag: boolean;
        unbreakableParts: boolean;
        noGravity: boolean;
        noHeatDamage: boolean;
        noBurnMarks: boolean;
        infiniteBuildArea: boolean;
        partClipping: boolean;
    };
}

export function isWorldSettings(val: unknown): val is WorldSettings {
    return (
        isObject<WorldSettings>(val) &&
        isObject(val.solarSystem) &&
        isString(val.solarSystem.name) &&
        isObject(val.mode) &&
        isGameMode(val.mode.mode) &&
        isBoolean(val.mode.allowQuicksaves) &&
        isObject(val.difficulty) &&
        isDifficulty(val.difficulty.difficulty) &&
        isObject(val.cheats) &&
        isBoolean(val.cheats.infiniteFuel) &&
        isBoolean(val.cheats.noAtmosphericDrag) &&
        isBoolean(val.cheats.unbreakableParts) &&
        isBoolean(val.cheats.noGravity) &&
        isBoolean(val.cheats.noHeatDamage) &&
        isBoolean(val.cheats.noBurnMarks) &&
        isBoolean(val.cheats.infiniteBuildArea) &&
        isBoolean(val.cheats.partClipping)
    );
}

export enum GameMode {
    SANDBOX = 0,
    CAREER = 1,
    CHALLENGE = 2
}

export type GameModeLike = 0 | 1 | 2;

export function isGameMode(val: unknown): val is GameMode {
    return isInEnum<GameMode>(val, GameMode);
}

export enum Difficulty {
    NORMAL = 0,
    HARD = 1
}

export type DifficultyLike = 0 | 1;

export function isDifficulty(val: unknown): val is Difficulty {
    return isInEnum<Difficulty>(val, Difficulty);
}