import { isArray, isVersion, Version } from "../../util";
import { asrt } from "../index.test";

const data: Version[] = [
    "1.387.26",
    "1.2",
    "73.29.0"
];

asrt(isArray(data, isVersion));