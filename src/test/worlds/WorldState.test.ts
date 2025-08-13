import { isWorldState, WorldState } from "../../worlds";
import { asrt } from "../index.test";

const data: WorldState = {
    "worldTime": 115670462.82800153,
    "timewarpPhase": 0,
    "mapView": true,
    "mapPosition": {
        "x": -3134385810.2416859,
        "y": 839928167.58039379,
        "z": 70630968.331636786
    },
    "mapAddress": "Planet:Sun",
    "targetAddress": "null",
    "playerAddress": "Rocket:69",
    "cameraDistance": 34.3353233
};

asrt(isWorldState(data));