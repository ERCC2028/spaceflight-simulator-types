import { isVideoSettings, VideoSettings } from "../../settings";
import { asrt } from "../index.test";

const data: VideoSettings = {
    "freeOrientation": true,
    "fps": 60,
    "menuScale": 0.49999997,
    "menuOpacity": 1.0,
    "cameraShake": true,
    "orbitLinesCount": 10,
    "FXAA": true
};

asrt(isVideoSettings(data));