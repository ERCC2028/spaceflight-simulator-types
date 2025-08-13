import { isSpaceCenterData, SpaceCenterData } from "../../custom_solar_systems";
import { asrt } from "../index.test";

const data: SpaceCenterData = {
    "address": "Earth",
    "angle": 90.0,
    "position_LaunchPad": {
        "horizontalPosition": 365.0,
        "height": 26.2
    }
};

asrt(isSpaceCenterData(data))