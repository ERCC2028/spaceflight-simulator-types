import { DefaultPlanet, isArray, isDefaultPlanet } from "../../util";
import { asrt } from "../index.test";

const data: DefaultPlanet[] = [
    DefaultPlanet.CALLISTO,
    DefaultPlanet.JUPITER,
    DefaultPlanet.VENUS
];

asrt(isArray(data, isDefaultPlanet));