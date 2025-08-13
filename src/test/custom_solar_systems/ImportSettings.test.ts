import { ImportSettings, isImportSettings } from "../../custom_solar_systems";
import { asrt } from "../index.test";

const data: ImportSettings = {
    "includeDefaultPlanets": false,
    "includeDefaultHeightmaps": true,
    "includeDefaultTextures": true,
    "hideStarsInAtmosphere": true
};

asrt(isImportSettings(data));