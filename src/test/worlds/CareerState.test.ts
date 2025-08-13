import { CareerState, isCareerState } from "../../worlds";
import { asrt } from "../index.test";

const data: CareerState = {
	"funds": 15.0,
	"unlocked_Parts": ["Heat Shield_0_0", "Engine Valiant_0_0"],
	"unlocked_Upgrades": [
		"Staging",
		"Side Boosters 1",
		"Liquids 1",
		"Powerful Rocketry",
		"Landing"
	]
};

asrt(isCareerState(data));