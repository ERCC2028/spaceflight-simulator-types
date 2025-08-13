import { join } from "path";
import { isArray, isInEnum, isString } from "../util";

export type Challenges = Challenge[];

export function isChallenges(val: unknown): val is Challenges {
    return isArray(val, isChallenge);
}

export type Challenge = DefaultChallengeLike | `Land_${string}`;

export function isChallenge(val: unknown): val is Challenge {
    return isInEnum<DefaultChallenge>(val, DefaultChallenge) || (isString(val) && val.startsWith("Land_"));
}

export enum DefaultChallenge {
    MERCURY_ONE_WAY = "Mercury_One_Way",
    MERCURY_LANDING = "Mercury_Landing",

    VENUS_ONE_WAY = "Venus_One_Way",
    VENUS_LANDING = "Venus_Landing",

    LIFTOFF = "Liftoff_0",
    REACH_10km = "Reach_10km",
    REACH_30km = "Reach_30km",
    REACH_DOWNRANGE = "Reach_Downrange",
    REACH_ORBIT = "Reach_Orbit",
    ORBIT_HIGH = "Orbit_High",

    MOON_ORBIT = "Moon_Orbit",
    LAND_MOON = "Land_Moon",
    MOON_TOUR = "Moon_Tour",

    ASTEROID_CRASH = "Asteroid_Crash",
    LAND_NEAR_EARTH_ASTEROID = "Land_Near_Earth_Asteroid",

    LAND_MARS = "Land_Mars",
    MARS_TOUR = "Mars_Tour",

    LAND_PHOBOS = "Land_Phobos",

    LAND_DEIMOS = "Land_Deimos",

    LAND_IO = "Land_Io",
    
    LAND_EUROPA = "Land_Europa",
    
    LAND_GANYMEDE = "Land_Ganymede",
    
    LAND_CALLISTO = "Land_Callisto"
}

export type DefaultChallengeLike = `${DefaultChallenge}`;

export function isDefaultChallenge(val: unknown): val is DefaultChallenge {
    return isInEnum<DefaultChallenge>(val, DefaultChallenge);
}