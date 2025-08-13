import { isArray, isObject, isUndefined } from "../../util/guard";
import { isVersion, Version } from "../../util/Version";
import { PlanetAchievementData, isPlanetAchievementData } from "./PlanetAchievementData";
import { PlanetAtmospherePhysicsData, isPlanetAtmospherePhysicsData } from "./PlanetAtmospherePhysicsData";
import { PlanetAtmosphereVisualsData, isPlanetAtmosphereVisualsData } from "./PlanetAtmosphereVisualsData";
import { PlanetBaseData } from "./PlanetBaseData";
import { isPlanetLandmark, PlanetLandmark } from "./PlanetLandmark";
import { isPlanetOrbitData, PlanetOrbitData } from "./PlanetOrbitData";
import { isPlanetPostProcessing, PlanetPostProcessing } from "./PlanetPostProcessing";
import { isPlanetTerrainData, PlanetTerrainData } from "./PlanetTerrainData";

export interface CustomPlanet {
    version: Version;
    BASE_DATA: PlanetBaseData;
    ATMOSPHERE_PHYSICS_DATA?: PlanetAtmospherePhysicsData;
    ATMOSPHERE_VISUALS_DATA?: PlanetAtmosphereVisualsData;
    TERRAIN_DATA?: PlanetTerrainData;
    POST_PROCESSING?: PlanetPostProcessing;
    ORBIT_DATA?: PlanetOrbitData;
    ACHIEVEMENT_DATA: PlanetAchievementData;
    LANDMARKS: PlanetLandmark[];
}

export function isCustomPlanet(val: unknown): val is CustomPlanet {
    return (
        isObject<CustomPlanet>(val) &&
        isVersion(val.version) &&
        (isUndefined(val.ATMOSPHERE_PHYSICS_DATA) || isPlanetAtmospherePhysicsData(val.ATMOSPHERE_PHYSICS_DATA)) &&
        (isUndefined(val.ATMOSPHERE_VISUALS_DATA) || isPlanetAtmosphereVisualsData(val.ATMOSPHERE_VISUALS_DATA)) &&
        (isUndefined(val.TERRAIN_DATA) || isPlanetTerrainData(val.TERRAIN_DATA)) &&
        (isUndefined(val.POST_PROCESSING) || isPlanetPostProcessing(val.POST_PROCESSING)) &&
        (isUndefined(val.ORBIT_DATA) || isPlanetOrbitData(val.ORBIT_DATA)) &&
        isPlanetAchievementData(val.ACHIEVEMENT_DATA) &&
        isArray(val.LANDMARKS, isPlanetLandmark)
    );
}

export * from "./PlanetAchievementData";
export * from "./PlanetAtmospherePhysicsData";
export * from "./PlanetAtmosphereVisualsData";
export * from "./PlanetBaseData";
export * from "./PlanetLandmark";
export * from "./PlanetOrbitData";
export * from "./PlanetPostProcessing";
export * from "./PlanetTerrainData";
export * from "./util";
