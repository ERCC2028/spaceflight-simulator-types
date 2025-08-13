import { isObject, isUnitInterval, UnitInterval } from "../util";

export interface AudioSettings {
    soundVolume: UnitInterval;
    musicVolume: UnitInterval;
}

export function isAudioSettings(val: unknown): val is AudioSettings {
    return (
        isObject<AudioSettings>(val) &&
        isUnitInterval(val.soundVolume) &&
        isUnitInterval(val.musicVolume)      
    );
}