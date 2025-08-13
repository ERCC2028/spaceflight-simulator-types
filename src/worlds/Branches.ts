import { isArray, isObject, isUInt, isUFloat, isString, isUndefined, UInt, UFloat, isInEnum, Angle, Planet, Int } from "../util";
import { Challenge, isChallenge } from ".";

export interface Branches {
    [branchId: UInt]: Branch;
}

export function isBranches(val: unknown): val is Branches {
    return (
        isObject<Branches>(val) &&
        Object.entries(val)
            .every(([branchId, branch]) =>
                /^\d+$/.test(branchId) &&
                isBranch(branch)
            )
    )
}

export interface Branch {
    a: UInt | -1;
    b: UInt | -1;
    T: UFloat;
    E: EventLog[];
    C: ChallengeLog[];
}

export function isBranch(val: unknown): val is Branch {
    return (
        isObject<Branch>(val) &&
        (isUInt(val.a) || val.a === -1) &&
        (isUInt(val.b) || val.b === -1) &&
        isUFloat(val.T) &&
        isArray(val.E, isEvent) &&
        isArray(val.C, isChallengeLog)
    );
}

export type EventLog<T extends EventLogTypeLike = EventLogTypeLike> = [ // TODO
    type: T,
    timestampAndIDK: `${UInt},${UInt}` | `${UInt}`,
    ...EventArgs[T]
];

export function isEvent(val: unknown): val is EventLog {
    return (
        isArray(val, isString) &&
        isEventLogType(val[0]) &&
        /^\d+(,\d+)?$/.test(val[1])
    );
}

export enum EventLogType {
    LANDED = "Landed",
    ORBIT = "Orbit",
    HEIGHT = "Height",
    ATMOSPHERE = "Atmosphere",
    CRASH = "Crash",
    PLANET = "Planet",
    REENTRY = "Reentry"
}

export type EventLogTypeLike = `${EventLogType}`;

export function isEventLogType(val: unknown): val is EventLogType {
    return isInEnum<EventLogType>(val, EventLogType);
}

export interface EventArgs {
    Landed: [
        landingOrTakeOff: "True" | "False",
        arg1: `${Int},${UInt}`
    ];
    Orbit: [
        type: "None" | "Sub" | "Low" | "High" | "Trans" | "Esc"
    ];
    Height: [
        height: "1000" | "5000" | "10000" | "150000" // `${UInt}`
    ];
    Atmosphere: [
        type: "Lower" | "Upper" | "Outside"
    ];
    Crash: [
        arg0: `${UInt}`,
        arg1: `${UInt},${UInt}` | `${UFloat}`
    ];
    Planet: [
        planet: Planet,
        arg1: `${Int},${UInt}`,
        arg2: `${Int},${UInt}`,
        arg3: `${Int},${UInt}`
    ];
    Reentry: [
        temperature: `${UFloat}`
    ];
}

export type ChallengeLog = `${Challenge},${0 | 1},${string}` | `${Challenge},${0 | 1}`;

export function isChallengeLog(val: unknown): val is ChallengeLog {
    if (!isString(val))
        return false;
    const [challenge, state, landmark] = val.split(",");
    return (
        isChallenge(challenge) &&
        (state === "0" || state === "1") &&
        (isUndefined(landmark) || isString(landmark))
    );
}