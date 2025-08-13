import { isWorldSettings, WorldSettings } from "../../worlds";
import { asrt } from "../index.test";

const data: WorldSettings = {
    "solarSystem": { "name": "Example 2" },
    "mode": { "mode": 0, "allowQuicksaves": true },
    "difficulty": { "difficulty": 0 },
    "playtime": {
        "lastPlayedTime_Ticks": 638901166559960010,
        "totalPlayTime_Seconds": 30.0
    },
    "cheats": {
        "infiniteFuel": false,
        "noAtmosphericDrag": false,
        "unbreakableParts": false,
        "noGravity": false,
        "noHeatDamage": false,
        "noBurnMarks": false,
        "infiniteBuildArea": false,
        "partClipping": false
    }
};

asrt(isWorldSettings(data));