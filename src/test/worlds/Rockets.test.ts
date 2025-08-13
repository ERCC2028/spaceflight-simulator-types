import { isRockets, Rockets } from "../../worlds";
import { asrt } from "../index.test";

const data: Rockets = [
	{
		"rocketName": "",
		"location": {
			"address": "Callisto",
			"position": { "x": -43797.118804931641, "y": -111913.2448425293 },
			"velocity": {
				"x": -2.6144714837528227e-8,
				"y": -3.9843250476678804e-8
			}
		},
		"rotation": 159.621719,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			}
		],
		"joints": [
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 1 }
		],
		"stages": [{ "stageId": 5, "partIndexes": [2] }],
		"staging_EditMode": false,
		"branch": 9
	},
	{
		"rocketName": "",
		"location": {
			"address": "Earth",
			"position": { "x": 531.2283935546875, "y": 315017.04296875 },
			"velocity": {
				"x": -4.1432501873828187e-9,
				"y": 1.6945067571327854e-8
			}
		},
		"rotation": 250.555328,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "RA Capsule",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"capsule_temp": "-Infinity",
					"shield_temp": "-Infinity"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 18
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": 12773373372.000326, "y": -3614880544.7817373 },
			"velocity": { "x": -1707.3349500286681, "y": -3728.0364879531348 }
		},
		"rotation": 59.9729424,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 1.5, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 2.5, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16788785511932103
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 2.5, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 4.5, "y": 6.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 4.5, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16788785511932103
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 4.5, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 2.5, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 9.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Parachute",
				"p": { "x": 1.0, "y": 10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 9.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Parachute",
				"p": { "x": -1.0, "y": 10.5 },
				"o": { "x": 1.0, "y": -1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 11.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 11.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 13.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 6.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Side Separator",
				"p": { "x": -1.5, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -2.5, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16788785511932103
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -2.5, "y": 6.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -4.5, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -2.5, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -4.5, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16788785511932103
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -4.5, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 28, "b": 0 },
			{ "a": 21, "b": 0 },
			{ "a": 8, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 1, "b": 2 },
			{ "a": 7, "b": 2 },
			{ "a": 2, "b": 5 },
			{ "a": 2, "b": 3 },
			{ "a": 4, "b": 3 },
			{ "a": 5, "b": 4 },
			{ "a": 5, "b": 6 },
			{ "a": 20, "b": 8 },
			{ "a": 9, "b": 8 },
			{ "a": 20, "b": 9 },
			{ "a": 9, "b": 19 },
			{ "a": 9, "b": 15 },
			{ "a": 9, "b": 14 },
			{ "a": 9, "b": 13 },
			{ "a": 9, "b": 12 },
			{ "a": 9, "b": 11 },
			{ "a": 9, "b": 10 },
			{ "a": 15, "b": 11 },
			{ "a": 15, "b": 14 },
			{ "a": 15, "b": 16 },
			{ "a": 16, "b": 17 },
			{ "a": 17, "b": 18 },
			{ "a": 21, "b": 22 },
			{ "a": 22, "b": 26 },
			{ "a": 25, "b": 22 },
			{ "a": 23, "b": 22 },
			{ "a": 23, "b": 24 },
			{ "a": 26, "b": 24 },
			{ "a": 26, "b": 27 }
		],
		"stages": [
			{ "stageId": 3, "partIndexes": [28, 21, 1] },
			{ "stageId": 4, "partIndexes": [20, 8] },
			{ "stageId": 5, "partIndexes": [13, 10] },
			{ "stageId": 6, "partIndexes": [14, 11, 12, 19] },
			{ "stageId": 7, "partIndexes": [19, 12, 20] }
		],
		"staging_EditMode": false,
		"branch": 31
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": -4895857491.6436815, "y": 11523686623.161766 },
			"velocity": { "x": 3926.7859234086727, "y": 1662.2910560096809 }
		},
		"rotation": 158.29068,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Parachute",
				"p": { "x": 1.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 3.0,
					"animation_state": 3.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Parachute",
				"p": { "x": -1.0, "y": 4.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 3.0,
					"animation_state": 3.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 7.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 11, "b": 0 },
			{ "a": 0, "b": 10 },
			{ "a": 0, "b": 6 },
			{ "a": 0, "b": 5 },
			{ "a": 0, "b": 4 },
			{ "a": 0, "b": 3 },
			{ "a": 0, "b": 2 },
			{ "a": 0, "b": 1 },
			{ "a": 6, "b": 2 },
			{ "a": 6, "b": 5 },
			{ "a": 6, "b": 7 },
			{ "a": 7, "b": 8 },
			{ "a": 8, "b": 9 }
		],
		"stages": [
			{ "stageId": 6, "partIndexes": [5, 2, 3, 10] },
			{ "stageId": 7, "partIndexes": [10, 3, 11] }
		],
		"staging_EditMode": false,
		"branch": 40
	},
	{
		"rocketName": "ISS",
		"location": {
			"address": "Earth",
			"position": { "x": -258376.34335963748, "y": 270773.38458916987 },
			"velocity": { "x": 1156.8761185502431, "y": 1078.08498449965 }
		},
		"rotation": 88.14593,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": true,
		"parts": [
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.73286295000611423
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Probe",
				"p": { "x": 0.0, "y": 1.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "width": 2.0 }
			},
			{
				"n": "Docking Port",
				"p": { "x": 1.5, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.73286295000611423
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": -2.73298133e-6 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 4.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.73286295000611423
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Probe",
				"p": { "x": 0.0, "y": 5.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "width": 2.0 }
			},
			{
				"n": "Docking Port",
				"p": { "x": -1.5, "y": 6.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.73286295000611423
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 7.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 8.0 },
				"o": { "x": 1.0, "y": 1.0, "z": -2.73298133e-6 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 8.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 7.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Docking Port",
				"p": { "x": 1.5, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Docking Port",
				"p": { "x": -1.5, "y": 2.0 },
				"o": { "x": 1.0, "y": -1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			}
		],
		"joints": [
			{ "a": 0, "b": 1 },
			{ "a": 20, "b": 1 },
			{ "a": 3, "b": 1 },
			{ "a": 2, "b": 1 },
			{ "a": 3, "b": 19 },
			{ "a": 3, "b": 5 },
			{ "a": 3, "b": 4 },
			{ "a": 18, "b": 5 },
			{ "a": 6, "b": 5 },
			{ "a": 7, "b": 6 },
			{ "a": 8, "b": 7 },
			{ "a": 8, "b": 10 },
			{ "a": 8, "b": 9 },
			{ "a": 10, "b": 17 },
			{ "a": 10, "b": 12 },
			{ "a": 11, "b": 10 },
			{ "a": 16, "b": 12 },
			{ "a": 14, "b": 12 },
			{ "a": 13, "b": 12 },
			{ "a": 15, "b": 14 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 122
	},
	{
		"rocketName": "",
		"location": {
			"address": "Moon",
			"position": { "x": -12105.261123500764, "y": -85708.378056310117 },
			"velocity": {
				"x": 2.6311539613743662e-7,
				"y": -1.5975967215808851e-8
			}
		},
		"rotation": 167.041443,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 0.00770647032,
		"RCS": true,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 3.0,
					"fuel_percent": 0.96481090660087865
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 2.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.4199981689453125,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 5 },
			{ "a": 4, "b": 0 },
			{ "a": 3, "b": 0 },
			{ "a": 2, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 5, "b": 6 },
			{ "a": 7, "b": 6 },
			{ "a": 8, "b": 7 }
		],
		"stages": [
			{ "stageId": 3, "partIndexes": [] },
			{ "stageId": 4, "partIndexes": [5] },
			{ "stageId": 5, "partIndexes": [8] }
		],
		"staging_EditMode": false,
		"branch": 77
	},
	{
		"rocketName": "ISS",
		"location": {
			"address": "Earth",
			"position": { "x": 262945.22142926621, "y": -227611.46330501846 },
			"velocity": { "x": -1102.84675936695, "y": -1298.3276404014096 }
		},
		"rotation": 70.08625,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.72836442485977893
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "RCS",
				"p": { "x": 0.99999994, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity"
			},
			{
				"n": "Probe",
				"p": { "x": -1.74845539e-7, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity",
				"N": { "width": 2.0 }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -3.496911e-7, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 1.0,
					"fuel_percent": 0.72836442485977893
				},
				"T": { "color_tex": "Metal", "shape_tex": "Edges Faces" }
			},
			{
				"n": "RCS",
				"p": { "x": 0.9999996, "y": 2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity"
			},
			{
				"n": "Docking Port",
				"p": { "x": -6.119594e-7, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.00000048, "y": 2.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity"
			},
			{
				"n": "Docking Port",
				"p": { "x": -1.50000024, "y": 1.5 },
				"o": { "x": 1.0, "y": -1.0, "z": 630.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.00000012, "y": 0.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity"
			}
		],
		"joints": [
			{ "a": 8, "b": 0 },
			{ "a": 2, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 7 },
			{ "a": 2, "b": 3 },
			{ "a": 6, "b": 3 },
			{ "a": 5, "b": 3 },
			{ "a": 4, "b": 3 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 130
	},
	{
		"rocketName": "ISS",
		"location": {
			"address": "Earth",
			"position": { "x": -207307.08511552881, "y": 310569.29258614714 },
			"velocity": { "x": 1334.6553159766293, "y": 855.41777375072354 }
		},
		"rotation": 225.76506,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Probe",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 360.0 },
				"t": "-Infinity",
				"N": { "width": 2.0 }
			},
			{
				"n": "Docking Port",
				"p": { "x": -1.50000012, "y": 0.5 },
				"o": { "x": 1.0, "y": -1.0, "z": 630.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Docking Port",
				"p": { "x": 1.49999988, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 630.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 143
	},
	{
		"rocketName": "",
		"location": {
			"address": "Earth",
			"position": { "x": -250782.50046432888, "y": -264303.09597002983 },
			"velocity": { "x": -1220.4206932748468, "y": 1074.8483573650365 }
		},
		"rotation": 336.7135,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 0.0,
		"RCS": false,
		"parts": [
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			}
		],
		"joints": [
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 1 }
		],
		"stages": [{ "stageId": 5, "partIndexes": [2] }],
		"staging_EditMode": false,
		"branch": 145
	},
	{
		"rocketName": "",
		"location": {
			"address": "Moon",
			"position": { "x": 154369.26079674883, "y": 34426.109668894365 },
			"velocity": { "x": -21.964621787103283, "y": -253.9680493444979 }
		},
		"rotation": 247.703156,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 0.977793157,
		"RCS": true,
		"parts": [
			{
				"n": "Engine Kolibri",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 3.0,
					"fuel_percent": 0.85593538164255067
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 2.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.4199981689453125,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Docking Port",
				"p": { "x": -1.5, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 90.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Docking Port",
				"p": { "x": 1.5, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": "-Infinity",
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				}
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": -2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": -10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 12 },
			{ "a": 0, "b": 1 },
			{ "a": 12, "b": 1 },
			{ "a": 1, "b": 6 },
			{ "a": 5, "b": 1 },
			{ "a": 4, "b": 1 },
			{ "a": 3, "b": 1 },
			{ "a": 2, "b": 1 },
			{ "a": 9, "b": 6 },
			{ "a": 6, "b": 8 },
			{ "a": 7, "b": 6 },
			{ "a": 10, "b": 9 },
			{ "a": 11, "b": 10 },
			{ "a": 12, "b": 13 },
			{ "a": 14, "b": 13 },
			{ "a": 14, "b": 15 }
		],
		"stages": [
			{ "stageId": 3, "partIndexes": [12, 0] },
			{ "stageId": 4, "partIndexes": [6] },
			{ "stageId": 5, "partIndexes": [11] }
		],
		"staging_EditMode": false,
		"branch": 153
	},
	{
		"rocketName": "",
		"location": {
			"address": "Moon",
			"position": { "x": -58991.344346724451, "y": -63266.736473977566 },
			"velocity": {
				"x": 7.8555828508797276e-10,
				"y": -7.9581496947866981e-10
			}
		},
		"rotation": 226.347977,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 0.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.01355903673430889
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.01355903673430889
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [{ "a": 1, "b": 0 }],
		"stages": [{ "stageId": 3, "partIndexes": [] }],
		"staging_EditMode": false,
		"branch": 151
	},
	{
		"rocketName": "",
		"location": {
			"address": "Earth",
			"position": { "x": 41817142.553232, "y": 15773956.13283796 },
			"velocity": { "x": 16.831430348732518, "y": -127.64450677584655 }
		},
		"rotation": 77.310585,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Engine Kolibri",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": -2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16762925895326145
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.16762925895326145
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": -10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 1 },
			{ "a": 1, "b": 2 },
			{ "a": 3, "b": 2 },
			{ "a": 3, "b": 4 }
		],
		"stages": [{ "stageId": 3, "partIndexes": [1, 0] }],
		"staging_EditMode": false,
		"branch": 167
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": -4417954635.31298, "y": -9163575986.3824863 },
			"velocity": { "x": -4077.4527716422704, "y": 3574.9973403095587 }
		},
		"rotation": 292.1773,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 1.0, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -2.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": -3.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "RCS",
				"p": { "x": -3.0, "y": 0.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 5 },
			{ "a": 4, "b": 0 },
			{ "a": 2, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 3 },
			{ "a": 3, "b": 5 },
			{ "a": 8, "b": 5 },
			{ "a": 7, "b": 5 },
			{ "a": 6, "b": 5 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 172
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": -2060308961.5473306, "y": -10737041917.668043 },
			"velocity": { "x": -4534.1082741585133, "y": 2208.4914456795609 }
		},
		"rotation": 59.22504,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -1.0, "y": 1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 3.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "RCS",
				"p": { "x": 3.0, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Cone Side",
				"p": { "x": 2.0, "y": 4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 2.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 8, "b": 0 },
			{ "a": 7, "b": 0 },
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 6, "b": 2 },
			{ "a": 5, "b": 2 },
			{ "a": 4, "b": 2 },
			{ "a": 3, "b": 2 },
			{ "a": 5, "b": 7 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 174
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 119008.12533884495, "y": 120829.50357957184 },
			"velocity": {
				"x": -6.7116184832016756e-10,
				"y": -3.0086524382966218e-9
			}
		},
		"rotation": 63.07139,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Parachute Side",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "Separator",
				"p": { "x": -1.0, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": -1.0, "y": 1.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": -1.0, "y": 1.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": -1.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "Parachute Side",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			}
		],
		"joints": [
			{ "a": 1, "b": 0 },
			{ "a": 1, "b": 5 },
			{ "a": 1, "b": 2 },
			{ "a": 2, "b": 3 },
			{ "a": 3, "b": 4 }
		],
		"stages": [
			{ "stageId": 5, "partIndexes": [] },
			{ "stageId": 6, "partIndexes": [] }
		],
		"staging_EditMode": false,
		"branch": 206
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 119010.92923288792, "y": 120826.23954148591 },
			"velocity": {
				"x": -3.6176464046633328e-9,
				"y": -2.1040000852678986e-9
			}
		},
		"rotation": 228.780624,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [],
		"stages": [{ "stageId": 7, "partIndexes": [0] }],
		"staging_EditMode": false,
		"branch": 207
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 117653.09536743164, "y": -122163.88276672363 },
			"velocity": {
				"x": -1.4889398602946358e-9,
				"y": 9.62408597260378e-10
			}
		},
		"rotation": 108.999931,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": true,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.79470107146602009
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "Parachute Side",
				"p": { "x": -1.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 3.0, "animation_state": 3.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 4, "b": 0 },
			{ "a": 0, "b": 3 },
			{ "a": 0, "b": 2 },
			{ "a": 0, "b": 1 }
		],
		"stages": [
			{ "stageId": 4, "partIndexes": [4] },
			{ "stageId": 5, "partIndexes": [3] },
			{ "stageId": 6, "partIndexes": [1] },
			{ "stageId": 7, "partIndexes": [1, 4] }
		],
		"staging_EditMode": false,
		"branch": 221
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 117683.0705871582, "y": -122143.46559143066 },
			"velocity": {
				"x": -2.7518579082119743e-10,
				"y": 1.185649245449838e-9
			}
		},
		"rotation": 215.915512,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 218
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 117648.71435546875, "y": -122166.1432800293 },
			"velocity": {
				"x": -1.248172010193116e-9,
				"y": -8.6837076418433412e-10
			}
		},
		"rotation": 108.738319,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 1 },
			{ "a": 1, "b": 2 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 222
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 143603.11372709245, "y": -196984.2353965941 },
			"velocity": { "x": -697.31838165080012, "y": -252.08338352815409 }
		},
		"rotation": 314.790436,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 1.0, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -2.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": -3.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "RCS",
				"p": { "x": -3.0, "y": 0.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 5 },
			{ "a": 4, "b": 0 },
			{ "a": 2, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 3 },
			{ "a": 3, "b": 5 },
			{ "a": 8, "b": 5 },
			{ "a": 7, "b": 5 },
			{ "a": 6, "b": 5 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 227
	},
	{
		"rocketName": "",
		"location": {
			"address": "Mars",
			"position": { "x": 379758.52134393732, "y": -1233727.3797911035 },
			"velocity": { "x": -201.81776951813785, "y": -45.551827089897934 }
		},
		"rotation": 174.2198,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -1.0, "y": 1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 3.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "RCS",
				"p": { "x": 3.0, "y": 0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Cone Side",
				"p": { "x": 2.0, "y": 4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 2.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 8, "b": 0 },
			{ "a": 7, "b": 0 },
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 6, "b": 2 },
			{ "a": 5, "b": 2 },
			{ "a": 4, "b": 2 },
			{ "a": 3, "b": 2 },
			{ "a": 5, "b": 7 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 229
	},
	{
		"rocketName": "",
		"location": {
			"address": "Earth",
			"position": { "x": 1985.7192993164063, "y": 315025.2783203125 },
			"velocity": {
				"x": -1.4233442868771817e-8,
				"y": 5.3127235943861706e-10
			}
		},
		"rotation": 276.150421,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Cone Side",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": -4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -2.0, "y": -4.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -2.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Separator",
				"p": { "x": -4.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 3.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -4.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -2.5, "y": 6.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -1.5, "y": 5.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -1.5, "y": 9.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 0.5, "y": 9.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.5, "y": 5.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.5, "y": 5.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -1.5, "y": 5.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Separator",
				"p": { "x": -4.0, "y": 7.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -4.0, "y": 10.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Parachute Side",
				"p": { "x": -3.0, "y": 13.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "RCS",
				"p": { "x": -3.0, "y": 13.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": -3.0, "y": 10.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Parachute Side",
				"p": { "x": -5.0, "y": 13.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "Separator",
				"p": { "x": -4.0, "y": 14.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": -4.0, "y": 15.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": -4.0, "y": 15.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": -4.0, "y": 17.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "RCS",
				"p": { "x": -5.0, "y": 13.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": -5.0, "y": 10.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": -4.0, "y": 10.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Side Separator",
				"p": { "x": -5.5, "y": 6.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -6.5, "y": 5.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -6.5, "y": 9.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -8.5, "y": 9.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -6.5, "y": 5.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -8.5, "y": 5.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 1.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -8.5, "y": 5.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -4.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": -6.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -6.0, "y": -4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -6.0, "y": -8.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -6.0, "y": -12.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -8.0, "y": -12.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -10.0, "y": -12.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -10.0, "y": -8.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -10.0, "y": -4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -10.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -8.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -10.0, "y": -12.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -8.0, "y": -12.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -4.0, "y": -8.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -8.0, "y": -8.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -8.0, "y": -4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -2.0, "y": -8.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -4.0, "y": -4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.70709021815777173
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [
			{ "a": 1, "b": 0 },
			{ "a": 1, "b": 2 },
			{ "a": 50, "b": 2 },
			{ "a": 2, "b": 49 },
			{ "a": 2, "b": 3 },
			{ "a": 4, "b": 3 },
			{ "a": 50, "b": 4 },
			{ "a": 34, "b": 4 },
			{ "a": 4, "b": 33 },
			{ "a": 4, "b": 5 },
			{ "a": 33, "b": 5 },
			{ "a": 26, "b": 5 },
			{ "a": 13, "b": 5 },
			{ "a": 6, "b": 5 },
			{ "a": 6, "b": 7 },
			{ "a": 12, "b": 7 },
			{ "a": 7, "b": 10 },
			{ "a": 7, "b": 8 },
			{ "a": 9, "b": 8 },
			{ "a": 10, "b": 9 },
			{ "a": 10, "b": 11 },
			{ "a": 25, "b": 13 },
			{ "a": 13, "b": 14 },
			{ "a": 25, "b": 14 },
			{ "a": 24, "b": 14 },
			{ "a": 23, "b": 14 },
			{ "a": 14, "b": 19 },
			{ "a": 14, "b": 18 },
			{ "a": 17, "b": 14 },
			{ "a": 16, "b": 14 },
			{ "a": 14, "b": 15 },
			{ "a": 19, "b": 15 },
			{ "a": 19, "b": 18 },
			{ "a": 20, "b": 19 },
			{ "a": 20, "b": 21 },
			{ "a": 21, "b": 22 },
			{ "a": 26, "b": 27 },
			{ "a": 31, "b": 27 },
			{ "a": 30, "b": 27 },
			{ "a": 28, "b": 27 },
			{ "a": 28, "b": 29 },
			{ "a": 31, "b": 29 },
			{ "a": 31, "b": 32 },
			{ "a": 35, "b": 34 },
			{ "a": 48, "b": 35 },
			{ "a": 35, "b": 36 },
			{ "a": 50, "b": 35 },
			{ "a": 47, "b": 36 },
			{ "a": 46, "b": 36 },
			{ "a": 37, "b": 36 },
			{ "a": 38, "b": 37 },
			{ "a": 45, "b": 38 },
			{ "a": 38, "b": 39 },
			{ "a": 38, "b": 47 },
			{ "a": 44, "b": 39 },
			{ "a": 39, "b": 40 },
			{ "a": 40, "b": 47 },
			{ "a": 41, "b": 40 },
			{ "a": 41, "b": 42 },
			{ "a": 41, "b": 48 },
			{ "a": 42, "b": 43 },
			{ "a": 48, "b": 43 },
			{ "a": 46, "b": 49 },
			{ "a": 50, "b": 46 },
			{ "a": 48, "b": 47 }
		],
		"stages": [
			{ "stageId": 2, "partIndexes": [32, 30, 4, 12, 11] },
			{ "stageId": 3, "partIndexes": [33, 26, 6] },
			{ "stageId": 4, "partIndexes": [25, 13] },
			{ "stageId": 5, "partIndexes": [23, 16] },
			{ "stageId": 6, "partIndexes": [17, 24] },
			{ "stageId": 7, "partIndexes": [24, 17, 25] }
		],
		"staging_EditMode": false,
		"branch": 232
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": 2419287256.4188533, "y": -78666156.350631416 },
			"velocity": { "x": 246.39821720867059, "y": -11994.296226589995 }
		},
		"rotation": 236.044586,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Parachute Side",
				"p": { "x": 1.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			},
			{
				"n": "Parachute Side",
				"p": { "x": -1.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 7.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 }
			}
		],
		"joints": [
			{ "a": 0, "b": 11 },
			{ "a": 0, "b": 10 },
			{ "a": 0, "b": 9 },
			{ "a": 0, "b": 5 },
			{ "a": 0, "b": 4 },
			{ "a": 0, "b": 3 },
			{ "a": 0, "b": 2 },
			{ "a": 0, "b": 1 },
			{ "a": 5, "b": 1 },
			{ "a": 5, "b": 4 },
			{ "a": 5, "b": 6 },
			{ "a": 6, "b": 7 },
			{ "a": 7, "b": 8 }
		],
		"stages": [
			{ "stageId": 5, "partIndexes": [9, 2] },
			{ "stageId": 6, "partIndexes": [3, 11] },
			{ "stageId": 7, "partIndexes": [11, 3, 10] }
		],
		"staging_EditMode": false,
		"branch": 241
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": 314291.132739033, "y": -537887.99394844973 },
			"velocity": { "x": -938.481437956874, "y": -308.23217663361152 }
		},
		"rotation": 236.388336,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 0.5, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -1.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -3.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -3.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -3.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -1.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 7 },
			{ "a": 2, "b": 6 },
			{ "a": 3, "b": 2 },
			{ "a": 3, "b": 5 },
			{ "a": 4, "b": 3 },
			{ "a": 4, "b": 7 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 270
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -100144.63838519837, "y": 358068.10687202949 },
			"velocity": { "x": 1478.4762082308662, "y": 720.43819143135477 }
		},
		"rotation": 88.68904,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -0.5, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 1.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 3.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 3.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 3.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 1.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": 1.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 7 },
			{ "a": 2, "b": 6 },
			{ "a": 3, "b": 2 },
			{ "a": 3, "b": 5 },
			{ "a": 4, "b": 3 },
			{ "a": 4, "b": 7 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 272
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -220155.069867298, "y": 204388.44796717167 },
			"velocity": {
				"x": -4.5538804442912806e-6,
				"y": 4.7635943190016405e-8
			}
		},
		"rotation": 31.4005356,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": true,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.91267991855587982
				},
				"T": { "color_tex": "_", "shape_tex": "_" },
				"burns": {
					"angle": -90.93437,
					"intensity": 1.21732891,
					"x": 0.0407763943,
					"top": "-144,266,-116,275,-116,275,-78,282,-78,282,-27,286,-27,286,18,286,18,286,69,284,69,284,106,279,106,279,135,270,135,270,146,263,",
					"bottom": "-140,-315,-120,-334,-120,-368,-119,-436,-119,-436,-100,-452,-100,-452,-93,-452,-93,-452,-93,-452,-93,-452,-93,-452,-93,-452,-92,-494,-92,-494,-92,-494,-92,-494,-92,-502,-92,-502,-92,-502,-92,-502,-92,-522,-92,-522,-30,-697,-30,-706,-29,-726,-29,-726,-9,-750,-9,-750,33,-750,33,-750,53,-724,53,-694,108,-518,108,-448,115,-448,115,-332,115,-332,115,-448,133,-432,133,-327,150,-310,"
				}
			},
			{
				"n": "Parachute Side",
				"p": { "x": 1.0, "y": 3.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 3.0, "animation_state": 3.0 },
				"burns": {
					"angle": -90.86328,
					"intensity": 1.21751738,
					"x": -0.9094734,
					"top": "-59,610,-49,617,-49,617,-20,627,-20,627,17,633,17,633,68,637,",
					"bottom": "-61,171,-46,151,-46,62,-46,49,-46,49,-46,37,-46,37,-26,18,-26,-23,-25,-84,-25,-84,-6,-100,-6,-100,2,-100,2,-100,2,-100,2,-100,2,-100,2,-100,2,-142,2,-142,2,-142,2,-142,2,-150,2,-150,2,-150,2,-150,3,-170,3,-170,64,-346,"
				}
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"burns": {
					"angle": -90.79772,
					"intensity": 1.20069432,
					"x": -0.9233266,
					"top": "-60,121,-58,123,-58,560,-47,567,-47,567,-19,577,-19,577,18,583,18,583,69,587,",
					"bottom": "-60,121,-45,102,-45,12,-45,-1,-45,-1,-45,-13,-45,-13,-25,-32,-25,-66,-25,-134,-25,-134,-6,-150,-6,-150,2,-150,2,-150,2,-150,2,-150,2,-150,2,-150,3,-192,3,-192,3,-192,3,-192,3,-202,3,-202,3,-220,3,-220,64,-396,"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 },
				"burns": {
					"angle": -90.8319855,
					"intensity": 1.21789467,
					"x": -0.963594735,
					"top": "-56,-179,-54,-177,-54,260,-43,267,-43,267,-15,277,-15,277,22,283,22,283,73,287,",
					"bottom": "-56,-179,-41,-199,-41,-288,-41,-301,-41,-301,-40,-313,-40,-313,-21,-332,-21,-366,-20,-434,-20,-434,-1,-450,-1,-450,7,-450,7,-450,7,-450,7,-450,7,-450,7,-450,7,-492,7,-492,7,-492,7,-492,7,-500,7,-500,7,-500,7,-500,8,-520,8,-520,69,-696,"
				}
			},
			{
				"n": "Parachute Side",
				"p": { "x": -1.0, "y": 3.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 },
				"burns": {
					"angle": -87.9845352,
					"intensity": 1.22068024,
					"x": 1.21039283,
					"top": "49,632,11,627,11,627,-18,619,-18,619,-28,612,-28,612,-29,601,-29,601,-29,601,-29,601,-31,551,-31,551,-31,551,-31,335,-32,333,-32,333,-33,320,-33,200,-33,193,-33,193,-35,193,-35,193,-35,184,-35,167,-35,167,-35,167,-42,176,-42,176,-48,177,-48,177,-53,174,",
					"bottom": "46,-345,-6,-170,-6,-100,-11,-100,-11,-100,-29,-83,-29,24,-44,39,-44,161,-53,174,"
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" },
				"burns": {
					"angle": -90.8475,
					"intensity": 1.22086334,
					"x": 0.09613154,
					"top": "-149,666,-121,675,-121,675,-84,682,-84,682,-33,686,-33,686,12,686,12,686,63,684,63,684,101,679,101,679,130,670,130,670,140,663,",
					"bottom": "-146,85,-127,66,-127,32,-126,-36,-126,-36,-107,-52,-107,-52,-99,-51,-99,-51,-99,-51,-99,-51,-99,-51,-99,-51,-99,-93,-99,-93,-99,-93,-99,-93,-99,-101,-99,-101,-99,-101,-99,-101,-98,-121,-98,-121,-37,-297,-37,-306,-36,-326,-36,-326,-16,-350,-16,-350,26,-350,26,-350,46,-324,46,-294,102,-119,102,-49,108,-48,108,-48,127,-32,127,72,144,90,"
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"burns": {
					"angle": -87.7140656,
					"intensity": 1.21089518,
					"x": 1.2185936,
					"top": "50,581,12,577,12,577,-17,569,-17,569,-28,562,-28,562,-28,552,-28,552,-28,552,-28,552,-30,502,-30,502,-30,502,-30,287,-32,283,-32,283,-33,270,-33,164,-34,143,-34,143,-36,143,-36,143,-36,135,-36,117,-36,117,-36,117,-43,127,-43,127,-49,127,-49,127,-54,124,",
					"bottom": "42,-394,-9,-220,-9,-150,-14,-150,-14,-150,-32,-133,-32,-26,-45,-11,-45,112,-54,124,"
				}
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				},
				"burns": {
					"angle": -91.178154,
					"intensity": 1.21675956,
					"x": 0.0514204353,
					"top": "-117,275,-79,281,-79,281,-28,285,-28,285,17,286,17,286,68,284,68,284,105,279,",
					"bottom": "-117,-437,-98,-452,-98,-452,-91,-452,-91,-452,-91,-452,-91,-452,-91,-452,-91,-452,-90,-494,-90,-494,-90,-494,-90,-494,-90,-502,-90,-502,-90,-502,-90,-502,-89,-522,-89,-522,-27,-697,-27,-706,-26,-726,-26,-726,-6,-750,-6,-750,37,-749,37,-749,56,-724,56,-693,111,-518,"
				}
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 1.0, "state_target": 1.0 },
				"burns": {
					"angle": -87.79677,
					"intensity": 1.21656549,
					"x": 1.0953846,
					"top": "88,283,37,282,37,282,0,277,0,277,-29,269,-29,269,-40,262,-40,262,-40,252,-40,252,-40,252,-40,252,-42,202,-42,202,-42,202,-42,-14,-44,-17,-44,-17,-45,-30,-45,-140,-46,-157,-46,-157,-48,-157,-48,-157,-48,-165,-48,-182,-48,-183,-48,-183,-55,-173,-55,-173,-61,-172,-61,-172,-66,-176,",
					"bottom": "50,-752,31,-727,31,-694,-20,-520,-20,-450,-25,-449,-25,-449,-43,-433,-43,-326,-57,-311,-57,-188,-66,-176,"
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 8 },
			{ "a": 0, "b": 7 },
			{ "a": 0, "b": 6 },
			{ "a": 0, "b": 5 },
			{ "a": 0, "b": 4 },
			{ "a": 0, "b": 3 },
			{ "a": 0, "b": 2 },
			{ "a": 0, "b": 1 },
			{ "a": 5, "b": 1 },
			{ "a": 5, "b": 4 }
		],
		"stages": [
			{ "stageId": 5, "partIndexes": [7] },
			{ "stageId": 6, "partIndexes": [3, 8, 2, 6] },
			{ "stageId": 7, "partIndexes": [8, 3, 7, 2, 6] }
		],
		"staging_EditMode": false,
		"branch": 283
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -220163.64573399723, "y": 204378.16183435917 },
			"velocity": {
				"x": 6.980514655197112e-8,
				"y": -3.1384377052745549e-7
			}
		},
		"rotation": 33.0412445,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				},
				"burns": {
					"angle": -90.8552246,
					"intensity": 1.22104633,
					"x": 0.111940421,
					"top": "-151,766,-123,775,-123,775,-85,782,-85,782,-34,786,-34,786,11,786,11,786,62,784,62,784,99,779,99,779,128,770,128,770,139,763,",
					"bottom": "-148,185,-128,166,-128,132,-127,64,-127,64,-108,48,-108,48,-101,48,-101,48,-101,48,-101,48,-101,48,-101,48,-100,7,-100,7,-100,7,-100,7,-100,-1,-100,-1,-100,-1,-100,-1,-100,-21,-100,-21,-38,-197,-38,-206,-38,-226,-38,-226,-18,-250,-18,-250,25,-250,25,-250,45,-224,45,-194,100,-19,100,52,107,52,107,52,125,68,125,172,142,190,"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" },
				"burns": {
					"angle": -90.86299,
					"intensity": 1.22122824,
					"x": 0.112972073,
					"top": "-151,766,-123,775,-123,775,-85,782,-85,782,-34,786,-34,786,11,786,11,786,62,784,62,784,99,779,99,779,128,770,128,770,139,763,",
					"bottom": "-148,185,-128,166,-128,125,-127,64,-127,64,-108,48,-108,48,-101,48,-101,48,-101,48,-101,48,-101,48,-101,48,-100,6,-100,6,-100,6,-100,6,-100,-2,-100,-2,-100,-2,-100,-2,-100,-22,-100,-22,-38,-197,-38,-206,-38,-226,-38,-226,-17,-250,-17,-250,25,-250,25,-250,45,-224,45,-194,100,-18,100,52,107,52,107,52,125,68,125,172,142,190,"
				}
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 3.0,
					"animation_state": 3.0,
					"temperature": "-Infinity"
				},
				"burns": {
					"angle": -87.62547,
					"intensity": 1.21069574,
					"x": 0.3936057,
					"top": "114,979,63,984,63,984,18,986,18,986,-33,985,-33,985,-70,981,-70,981,-99,973,",
					"bottom": "107,176,41,1,41,-7,40,-27,40,-27,19,-51,19,-51,-23,-49,-23,-49,-42,-23,-42,10,-92,184,"
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 1 },
			{ "a": 1, "b": 2 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 284
	},
	{
		"rocketName": "",
		"location": {
			"address": "Sun",
			"position": { "x": 4739041382.9727564, "y": -2768861680.0871453 },
			"velocity": { "x": -3726.048156380677, "y": -6994.8518424608956 }
		},
		"rotation": 234.184967,
		"angularVelocity": 0.0,
		"throttleOn": false,
		"throttlePercent": 1.0,
		"RCS": true,
		"parts": [
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.99155745174407428
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 1.5, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 2.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 3.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.28845486033518186
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 5.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.28845486033518186
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": 5.0, "y": 6.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 5.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 3.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": 3.0, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 4.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 3.0,
					"height": 0.39500045776367188,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 3.0,
					"width": 3.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 5.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 3.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.5,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 0.0, "y": 7.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.99155745174407428
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Parachute Side",
				"p": { "x": 1.0, "y": 11.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "RCS",
				"p": { "x": 1.0, "y": 10.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": 1.0, "y": 7.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Parachute Side",
				"p": { "x": -1.0, "y": 11.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "deploy_state": 0.0, "animation_state": 0.0 }
			},
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 11.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" }
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 12.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 12.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": "-Infinity" }
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 14.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": "-Infinity"
				}
			},
			{
				"n": "RCS",
				"p": { "x": -1.0, "y": 10.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Landing Leg",
				"p": { "x": -1.0, "y": 7.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "state": 0.0, "state_target": 0.0 }
			},
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 7.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Side Separator",
				"p": { "x": -1.5, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -2.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -3.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.28845486033518186
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -5.0, "y": 2.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.28845486033518186
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Cone Side",
				"p": { "x": -5.0, "y": 6.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -5.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -3.0, "y": 2.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": true,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": -3.0, "y": 6.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			}
		],
		"joints": [
			{ "a": 32, "b": 0 },
			{ "a": 24, "b": 0 },
			{ "a": 9, "b": 0 },
			{ "a": 1, "b": 0 },
			{ "a": 1, "b": 2 },
			{ "a": 2, "b": 3 },
			{ "a": 3, "b": 8 },
			{ "a": 3, "b": 7 },
			{ "a": 4, "b": 3 },
			{ "a": 4, "b": 6 },
			{ "a": 5, "b": 4 },
			{ "a": 5, "b": 8 },
			{ "a": 9, "b": 10 },
			{ "a": 10, "b": 11 },
			{ "a": 23, "b": 11 },
			{ "a": 12, "b": 11 },
			{ "a": 12, "b": 22 },
			{ "a": 12, "b": 23 },
			{ "a": 12, "b": 21 },
			{ "a": 12, "b": 17 },
			{ "a": 12, "b": 16 },
			{ "a": 12, "b": 15 },
			{ "a": 12, "b": 14 },
			{ "a": 12, "b": 13 },
			{ "a": 17, "b": 13 },
			{ "a": 17, "b": 16 },
			{ "a": 17, "b": 18 },
			{ "a": 18, "b": 19 },
			{ "a": 19, "b": 20 },
			{ "a": 24, "b": 25 },
			{ "a": 25, "b": 26 },
			{ "a": 26, "b": 31 },
			{ "a": 26, "b": 30 },
			{ "a": 27, "b": 26 },
			{ "a": 27, "b": 29 },
			{ "a": 28, "b": 27 },
			{ "a": 28, "b": 31 }
		],
		"stages": [
			{ "stageId": 3, "partIndexes": [32, 24, 1] },
			{ "stageId": 4, "partIndexes": [9] },
			{ "stageId": 5, "partIndexes": [11, 23] },
			{ "stageId": 6, "partIndexes": [15, 22, 14, 21] },
			{ "stageId": 7, "partIndexes": [22, 15, 23, 14, 21] }
		],
		"staging_EditMode": false,
		"branch": 287
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -204828.60476437749, "y": -350788.5314795553 },
			"velocity": { "x": -1388.4916390216983, "y": 490.56288017576253 }
		},
		"rotation": 353.875427,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": 0.5, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -1.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": -3.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": -4.0, "y": 2.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Cone Side",
				"p": { "x": -3.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": -4.0, "y": -0.5 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -3.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": -1.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": -1.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 9 },
			{ "a": 2, "b": 8 },
			{ "a": 3, "b": 2 },
			{ "a": 3, "b": 7 },
			{ "a": 3, "b": 6 },
			{ "a": 5, "b": 3 },
			{ "a": 3, "b": 4 },
			{ "a": 5, "b": 9 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 295
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -204351.44396474125, "y": -352600.16266689781 },
			"velocity": { "x": -1388.1702510527243, "y": 480.26656682806868 }
		},
		"rotation": 231.302261,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "" }
			},
			{
				"n": "Side Separator",
				"p": { "x": -0.5, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "left" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 1.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Fuel Tank",
				"p": { "x": 3.0, "y": -1.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width_a": 2.0,
					"width_b": 2.0,
					"height": 4.0,
					"fuel_percent": 0.0
				},
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "RCS",
				"p": { "x": 4.0, "y": 2.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "RCS",
				"p": { "x": 4.0, "y": -0.5 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity"
			},
			{
				"n": "Cone Side",
				"p": { "x": 3.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 3.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Engine Hawk",
				"p": { "x": 1.0, "y": -1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				}
			},
			{
				"n": "Cone Side",
				"p": { "x": 1.0, "y": 3.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "size": 2.0 },
				"T": { "color_tex": "_", "shape_tex": "_" }
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 1, "b": 0 },
			{ "a": 2, "b": 9 },
			{ "a": 2, "b": 8 },
			{ "a": 3, "b": 2 },
			{ "a": 3, "b": 7 },
			{ "a": 6, "b": 3 },
			{ "a": 3, "b": 5 },
			{ "a": 3, "b": 4 },
			{ "a": 6, "b": 9 }
		],
		"stages": [],
		"staging_EditMode": false,
		"branch": 297
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -40964.6625176893, "y": -307523.02311835537 },
			"velocity": { "x": -32.507758353665, "y": 121.86457177127637 }
		},
		"rotation": 313.157928,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 3.0,
					"width": 3.0,
					"shield_temp": 1726.535888671875
				},
				"burns": {
					"angle": -38.8803329,
					"intensity": 1.2363,
					"x": 0.0,
					"top": "-94,117,-86,123,-86,123,-74,120,-74,120,-49,103,-49,103,-20,78,-20,78,14,40,14,40,42,5,42,5,72,-37,72,-37,91,-69,91,-69,102,-97,102,-97,102,-110,",
					"bottom": "-94,117,94,-117,94,-117,102,-110,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 314
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -34374.053560569882, "y": -313378.58579263836 },
			"velocity": { "x": -16.677531182765961, "y": 80.583104610443115 }
		},
		"rotation": 151.3492,
		"angularVelocity": 437.4956,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "RCS",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": 222.864822,
				"burns": {
					"angle": -143.234314,
					"intensity": 1.03626752,
					"x": 0.0,
					"top": "27,-20,-27,20,-27,20,-41,2,",
					"bottom": "27,-20,13,-39,13,-39,-17,-44,-17,-44,-27,-36,-27,-36,-37,-29,-37,-29,-41,2,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 303
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -35236.592363670468, "y": -312642.04666147381 },
			"velocity": { "x": -21.483804702758789, "y": 89.978675842285156 }
		},
		"rotation": 202.377853,
		"angularVelocity": 40.92044,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 233.81842,
				"N": {
					"width": 2.0,
					"width_b": 3.0,
					"height": 0.39500045776367188,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" },
				"burns": {
					"angle": -84.94923,
					"intensity": 1.03522038,
					"x": 0.0,
					"top": "-157,-76,-104,-41,-104,-41,-104,-41,-104,-41,-100,9,-100,9,100,-9,100,-63,142,-102,",
					"bottom": "-157,-76,142,-102,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 305
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -34890.048754051328, "y": -313090.844390966 },
			"velocity": { "x": -14.793676376342773, "y": 77.505446434021 }
		},
		"rotation": 203.886017,
		"angularVelocity": 246.548691,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "RCS",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 210.142,
				"burns": {
					"angle": 167.441864,
					"intensity": 1.0410949,
					"x": 0.0,
					"top": "-33,-7,33,7,33,7,38,-15,",
					"bottom": "-33,-7,-28,-30,-28,-30,-3,-47,-3,-47,10,-44,10,-44,22,-41,22,-41,38,-15,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 307
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -36402.986711815, "y": -311565.71456918865 },
			"velocity": { "x": -28.983155250549316, "y": 97.347299575805664 }
		},
		"rotation": 205.00032,
		"angularVelocity": 215.141434,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 73.371315,
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "right" },
				"burns": {
					"angle": -103.977142,
					"intensity": 1.04085028,
					"x": 0.0,
					"top": "-71,60,-47,66,-47,66,-11,-80,",
					"bottom": "-71,60,-35,-86,-35,-86,-11,-80,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 309
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -36349.555803611875, "y": -311608.69894418865 },
			"velocity": { "x": -32.058334350585938, "y": 106.01828193664551 }
		},
		"rotation": 214.317535,
		"angularVelocity": -111.462326,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Side Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": 69.4946,
				"N": { "force_percent": 0.5 },
				"T": { "fragment": "right" },
				"burns": {
					"angle": 14.2115564,
					"intensity": 1.03731012,
					"x": 0.0,
					"top": "86,35,-59,72,-59,72,-65,47,",
					"bottom": "86,35,80,11,80,11,-65,48,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 311
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -40604.3696590535, "y": -307916.88353322993 },
			"velocity": { "x": -12.105120318573967, "y": 97.2514937204776 }
		},
		"rotation": 75.0364151,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 269.11322,
				"N": {
					"width": 3.0,
					"width_b": 2.0,
					"height": 2.0,
					"height_max": 4.5,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" },
				"burns": {
					"angle": -1.68611157,
					"intensity": 1.23654807,
					"x": 0.0,
					"top": "-253,93,-54,148,-54,148,-54,148,-54,148,-4,150,-4,150,4,-150,",
					"bottom": "-253,93,-247,-107,-247,-107,-46,-151,-46,-151,-46,-151,-46,-151,4,-150,"
				}
			}
		],
		"joints": [],
		"stages": [{ "stageId": 5, "partIndexes": [0] }],
		"staging_EditMode": false,
		"branch": 318
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -41527.891005564808, "y": -306735.22368181992 },
			"velocity": { "x": -45.687597055925188, "y": 140.03795409591703 }
		},
		"rotation": 122.384056,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Parachute Side",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": 329.652618,
				"N": { "deploy_state": 0.0, "animation_state": 0.0 },
				"burns": {
					"angle": -49.3082161,
					"intensity": 1.246041,
					"x": 0.0,
					"top": "0,0,-6,5,-6,5,-30,5,-30,5,-75,-46,",
					"bottom": "0,0,-65,-76,-65,-76,-71,-71,-71,-71,-75,-46,"
				}
			}
		],
		"joints": [],
		"stages": [{ "stageId": 6, "partIndexes": [0] }],
		"staging_EditMode": false,
		"branch": 321
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -41991.562178099543, "y": -306296.632180165 },
			"velocity": { "x": -78.99946770395826, "y": 176.95095765566131 }
		},
		"rotation": 108.122742,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Engine Valiant",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 187.186264,
				"B": {
					"engine_on": false,
					"heat_on__for_creative_use": true,
					"gimbal_on": true
				},
				"burns": {
					"angle": 168.104584,
					"intensity": 1.23605311,
					"x": 0.0,
					"top": "-207,15,-61,16,-61,34,-15,73,-15,73,15,-73,",
					"bottom": "-207,15,-183,-97,-183,-97,-45,-41,-45,-41,-42,-56,-42,-56,15,-73,"
				}
			}
		],
		"joints": [],
		"stages": [{ "stageId": 5, "partIndexes": [0] }],
		"staging_EditMode": false,
		"branch": 323
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -40778.731090302135, "y": -307736.71604517731 },
			"velocity": { "x": 0.69181768017492939, "y": 76.672205816346462 }
		},
		"rotation": 118.129433,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "RCS",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": 297.5243,
				"burns": {
					"angle": 1.53113592,
					"intensity": 1.23151755,
					"x": 0.0,
					"top": "35,22,14,45,14,45,1,45,1,45,-11,45,-11,45,-34,24,-34,24,-34,1,",
					"bottom": "35,22,34,-1,34,-1,-34,1,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 325
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -42846.649972941661, "y": -305199.75273357722 },
			"velocity": { "x": -142.692572708347, "y": 258.25367211428829 }
		},
		"rotation": 168.3144,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Separator",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 252.381531,
				"N": {
					"width": 2.0,
					"width_b": 2.0,
					"height": 0.42000007629394531,
					"height_max": 4.0,
					"force_percent": 0.5
				},
				"T": { "color_tex": "" },
				"burns": {
					"angle": -78.4691849,
					"intensity": 1.24914992,
					"x": 0.0,
					"top": "-141,-57,-127,10,-127,10,-106,22,-106,22,-98,20,-98,20,-98,20,-98,20,98,-20,",
					"bottom": "-141,-57,-126,-76,-126,-76,-122,-77,-122,-98,-105,-235,-105,-310,-91,-339,-91,-339,-49,-347,-49,-347,-25,-327,-25,-327,-21,-307,-21,-302,74,-138,74,-138,78,-118,78,-118,78,-118,78,-118,80,-110,80,-110,80,-110,80,-110,88,-69,88,-69,88,-69,88,-69,98,-20,"
				}
			},
			{
				"n": "Parachute Side",
				"p": { "x": 1.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 162.824036,
				"N": { "deploy_state": 0.0, "animation_state": 0.0 },
				"burns": {
					"angle": -52.99,
					"intensity": 1.24580526,
					"x": -0.798527658,
					"top": "-133,-276,-72,-96,-72,-96,-72,-95,-72,-51,-31,3,-31,3,-6,5,-6,5,0,0,0,0,0,0,0,0,160,-120,",
					"bottom": "-114,-352,-83,-345,-83,-345,-71,-329,-71,-329,-70,-323,-70,-323,-70,-323,-70,-323,-69,-324,-69,-324,87,-216,"
				}
			},
			{
				"n": "Heat Shield",
				"p": { "x": 0.0, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"width_original": 2.0,
					"width": 2.0,
					"shield_temp": "-Infinity"
				},
				"burns": {
					"angle": -79.18046,
					"intensity": 1.24980152,
					"x": -0.187711328,
					"top": "-121,39,-108,106,-108,106,-87,118,-87,118,-79,117,-79,117,-79,117,-79,117,117,79,",
					"bottom": "-121,39,-106,20,-106,20,-102,19,-102,-1,-83,-145,-83,-213,-68,-242,-68,-242,-26,-250,-26,-250,-2,-229,-2,-229,2,-209,2,-203,94,-38,94,-38,98,-19,98,-19,98,-19,98,-19,100,-11,100,-11,100,-11,100,-11,108,30,108,30,108,30,108,30,117,79,"
				}
			},
			{
				"n": "Capsule",
				"p": { "x": 0.0, "y": 1.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": { "temperature": 430.70046997070313 },
				"burns": {
					"angle": -78.46364,
					"intensity": 1.22681427,
					"x": -0.199980974,
					"top": "-121,41,-107,108,-107,108,-86,120,-86,120,-78,118,-78,118,-78,118,-78,118,118,78,",
					"bottom": "-121,41,-106,22,-106,22,-102,21,-102,0,-85,-137,-85,-212,-71,-241,-71,-241,-29,-249,-29,-249,-5,-229,-5,-229,-1,-209,-1,-204,94,-40,94,-40,98,-20,98,-20,98,-20,98,-20,100,-12,100,-12,100,-12,100,-12,108,29,108,29,108,29,108,29,118,78,"
				}
			},
			{
				"n": "Parachute",
				"p": { "x": 0.0, "y": 3.0 },
				"o": { "x": -1.0, "y": 1.0, "z": 0.0 },
				"t": "-Infinity",
				"N": {
					"deploy_state": 0.0,
					"animation_state": 0.0,
					"temperature": 369.331787109375
				},
				"burns": {
					"angle": -100.830132,
					"intensity": 1.2312597,
					"x": -0.563688159,
					"top": "84,236,71,303,71,303,49,315,49,315,42,313,42,313,42,313,42,313,-155,276,",
					"bottom": "84,236,68,217,68,217,64,216,64,196,45,52,45,-17,30,-45,30,-45,-11,-53,-11,-53,-36,-32,-36,-32,-40,-13,-40,-7,-132,158,"
				}
			}
		],
		"joints": [
			{ "a": 0, "b": 2 },
			{ "a": 0, "b": 1 },
			{ "a": 2, "b": 3 },
			{ "a": 3, "b": 4 }
		],
		"stages": [{ "stageId": 6, "partIndexes": [1] }],
		"staging_EditMode": false,
		"branch": 327
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -41626.319872948581, "y": -306798.22305770824 },
			"velocity": { "x": -27.482161996548111, "y": 107.40535653611416 }
		},
		"rotation": 125.472336,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Landing Leg",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 140.687408,
				"N": { "state": 0.0, "state_target": 0.0 },
				"burns": {
					"angle": -64.780304,
					"intensity": 1.24512267,
					"x": 0.0,
					"top": "-129,-136,-124,-135,-124,-135,-118,-138,-118,-138,-116,-149,-116,-149,-109,-148,-109,-133,-105,-126,-105,-126,-103,-127,-103,-127,-53,-20,-53,-10,-48,2,-48,2,-39,7,-39,7,-31,8,-31,8,7,1,7,1,7,-5,",
					"bottom": "-129,-136,-117,-192,-117,-192,-112,-191,-112,-191,-108,-185,-108,-173,-96,-171,-96,-171,-91,-166,-91,-166,-90,-163,-90,-163,-82,-146,-82,-146,-76,-149,-76,-149,-73,-141,-73,-136,-28,-42,-28,-42,-17,-51,-17,-51,-13,-47,-13,-47,7,-5,"
				}
			}
		],
		"joints": [],
		"stages": [{ "stageId": 6, "partIndexes": [0] }],
		"staging_EditMode": false,
		"branch": 329
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -41381.794465704595, "y": -307080.50578692538 },
			"velocity": { "x": -1.6575744748734895, "y": 74.830515142613123 }
		},
		"rotation": 260.690857,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "RCS",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 0.0 },
				"t": 51.0672379,
				"burns": {
					"angle": -119.959969,
					"intensity": 1.24489546,
					"x": 0.0,
					"top": "-45,-12,-37,18,-37,18,-17,30,-17,30,17,-30,",
					"bottom": "-45,-12,-39,-22,-39,-22,-33,-33,-33,-33,-3,-41,-3,-41,17,-30,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 331
	},
	{
		"rocketName": "",
		"location": {
			"address": "Venus",
			"position": { "x": -42080.16051407178, "y": -306239.29718088941 },
			"velocity": { "x": -29.502571432222034, "y": 107.49366888784448 }
		},
		"rotation": 299.3201,
		"angularVelocity": 0.0,
		"throttleOn": true,
		"throttlePercent": 1.0,
		"RCS": false,
		"parts": [
			{
				"n": "Docking Port",
				"p": { "x": 0.0, "y": 0.0 },
				"o": { "x": 1.0, "y": 1.0, "z": 270.0 },
				"t": 50.41071,
				"N": {
					"width": 0.95,
					"force_multiplier": 0.5,
					"sep_force_multiplier": 0.5
				},
				"burns": {
					"angle": -43.5128365,
					"intensity": 1.244667,
					"x": 0.0,
					"top": "-23,36,-13,47,-13,47,-9,43,-9,43,10,62,10,62,62,7,",
					"bottom": "-23,36,-22,35,-22,24,22,-24,22,-24,28,-18,28,-18,35,-25,35,-25,46,-15,46,-8,62,7,"
				}
			}
		],
		"joints": [],
		"stages": [],
		"staging_EditMode": false,
		"branch": 333
	}
];

asrt(isRockets(data))