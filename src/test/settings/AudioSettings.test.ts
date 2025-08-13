import { AudioSettings, isAudioSettings } from "../../settings";
import { asrt } from "../index.test";

const data: AudioSettings = {
    "soundVolume": 1.0,
    "musicVolume": 0.254308
};

asrt(isAudioSettings(data));