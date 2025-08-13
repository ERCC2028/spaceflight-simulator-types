import { Challenges, isChallenges } from "../../worlds";
import { asrt } from "../index.test";

const data: Challenges = ["Liftoff_0","Reach_10km","Reach_30km","Moon_Orbit","Reach_Orbit","Orbit_High","Land_Moon","Reach_Downrange","Land_Near_Earth_Asteroid","Venus_One_Way","Asteroid_Crash"];

asrt(isChallenges(data));