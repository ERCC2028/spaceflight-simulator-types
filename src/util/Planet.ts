import { isInEnum, isString } from ".";

export type Planet = DefaultPlanetLike | string;

export function isPlanet(val: unknown): val is Planet {
    return isString(val);
}

export enum DefaultPlanet {
    SUN = "Sun",
    MERCURY = "Mercury",
    VENUS = "Venus",
    EARTH = "Earth",
    MOON = "Moon",
    CAPTURED_ASTEROID = "Near_Earth_Asteroid",
    MARS = "Mars",
    PHOBOS = "Phobos",
    DEIMOS = "Deimos",
    JUPITER = "Jupiter",
    IO = "Io",
    EUROPA = "Europa",
    GANYMEDE = "Ganymede",
    CALLISTO = "Callisto"
}

export type DefaultPlanetLike = `${DefaultPlanet}`;

export function isDefaultPlanet(val: unknown): val is DefaultPlanet {
    return isInEnum<DefaultPlanet>(val, DefaultPlanet);
}