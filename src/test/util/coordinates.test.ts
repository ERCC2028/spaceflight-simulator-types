import { isXYCoordinates, isXYZCoordinates, XYCoordinates, XYZCoordinates } from "../../util";
import { asrt } from "../index.test";

const xy: XYCoordinates = {
    x: 1.3,
    y: 0
};

asrt(isXYCoordinates(xy));

const xyz: XYZCoordinates = {
    x: 2,
    y: 3,
    z: 1.387
};

asrt(isXYZCoordinates(xyz));