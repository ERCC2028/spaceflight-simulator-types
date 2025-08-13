import { Blueprint, isBlueprint, Part, PartTexture } from "../../blueprints";
import { asrt } from "../index.test";

const data: Blueprint = {
    "center": 10.0,
    "parts": [
        {
            "n": "Base",
            "p": {
                "x": 0.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 3.0,
                "height": 2.5,
                "extra": 0.0,
                "fuel_percent": 1.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.Base,
        {
            "n": "Base Small",
            "p": {
                "x": 5.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 3.0,
                "height": 2.5,
                "fuel_percent": 1.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.BaseSmall,
        {
            "n": "Capsule",
            "p": {
                "x": 10.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "temperature": "-Infinity"
            }
        } satisfies Part.Capsule,
        {
            "n": "Cone",
            "p": {
                "x": 15.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 2.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.Cone,
        {
            "n": "Cone Round",
            "p": {
                "x": 20.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 2.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.ConeRound,
        {
            "n": "Cone Side",
            "p": {
                "x": 25.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 2.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.ConeSide,
        {
            "n": "Docking Port",
            "p": {
                "x": 45.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 1.0,
                "force_multiplier": 0.5,
                "sep_force_multiplier": 0.5
            }
        } satisfies Part.DockingPort,
        {
            "n": "Engine Frontier",
            "p": {
                "x": 50.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EngineFrontier,
        {
            "n": "Engine Hawk",
            "p": {
                "x": 55.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EngineHawk,
        {
            "n": "Engine Kolibri",
            "p": {
                "x": 60.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EngineKolibri,
        {
            "n": "Engine Titan",
            "p": {
                "x": 65.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EngineTitan,
        {
            "n": "Engine Valiant",
            "p": {
                "x": 70.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EngineValiant,
        {
            "n": "Booster Tut 1",
            "p": {
                "x": 18.5,
                "y": 93.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 2.0,
                "height": 2.5,
                "fuel_percent": 1.0
            },
            "B": {
                "primed": false,
                "heat_on__for_creative_use": true
            }
        } satisfies Part.BoosterTut1,
        {
            "n": "Booster Tut 3",
            "p": {
                "x": 1.0,
                "y": 86.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 2.0,
                "height": 5.0,
                "fuel_percent": 1.0
            },
            "B": {
                "primed": false,
                "heat_on__for_creative_use": true
            }
        } satisfies Part.BoosterTut3,
        {
            "n": "Engine Peregrine",
            "p": {
                "x": 7.5,
                "y": 48.5
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true,
                "gimbal_on": true
            }
        } satisfies Part.EnginePeregrine,
        {
            "n": "Fairing",
            "p": {
                "x": 90.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width_original": 1.0,
                "width_a": 1.0,
                "width_b": 1.0,
                "height": 1.0,
                "force_percent": 0.5
            },
            "B": {
                "occupied_a": false,
                "detach_edge": false,
                "adapt_to_tank": false
            },
            "T": {
                "fragment": "",
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.Fairing,
        {
            "n": "Fairing Cone",
            "p": {
                "x": 95.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width_original": 3.0,
                "width": 3.0,
                "height": 4.0,
                "force_percent": 0.5
            },
            "B": {
                "detach_edge": false,
                "adapt_to_tank": false
            },
            "T": {
                "fragment": "",
                "color_tex": "_",
                "shade_tex": "_"
            }
        } satisfies Part.FairingCone,
        {
            "n": "Fairing Cone Round",
            "p": {
                "x": 100.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "force_percent": 0.5,
                "width_original": 1.0,
                "width": 1.0
            },
            "B": {
                "detach_edge": true,
                "adapt_to_tank": false
            },
            "T": {
                "fragment": "",
                "color_tex": "_",
                "shade_tex": "_"
            }
        } satisfies Part.FairingConeRound,
        {
            "n": "Fuel Tank",
            "p": {
                "x": 105.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width_original": 1.0,
                "width_a": 1.0,
                "width_b": 1.0,
                "height": 1.0,
                "fuel_percent": 1.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.FuelTank,
        {
            "n": "Heat Shield",
            "p": {
                "x": 110.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width_original": 2.0,
                "width": 2.0,
                "shield_temp": "-Infinity"
            }
        } satisfies Part.HeatShield,
        {
            "n": "Heat Shield Hollow",
            "p": {
                "x": 115.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width_original": 5.0,
                "width": 5.0,
                "shield_temp": "-Infinity"
            }
        } satisfies Part.HeatShieldHollow,
        {
            "n": "Landing Leg",
            "p": {
                "x": 120.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "state": 0.0,
                "state_target": 0.0
            }
        } satisfies Part.LandingLeg,
        {
            "n": "Landing Leg Big",
            "p": {
                "x": 125.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "state": 0.0,
                "state_target": 0.0
            }
        } satisfies Part.LandingLegBig,
        {
            "n": "CapsuleNew",
            "p": {
                "x": 130.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "capsule_temp": "-Infinity",
                "shield_temp": "-Infinity"
            },
            "B": {
                "interstage": false
            }
        } satisfies Part.CapsuleNew,
        {
            "n": "Placeholder Battery",
            "p": {
                "x": 135.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 1.0
            }
        } satisfies Part.PlaceholderBattery,
        {
            "n": "Placeholder ION",
            "p": {
                "x": 140.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false
            }
        } satisfies Part.PlaceholderION,
        {
            "n": "Placeholder RTG",
            "p": {
                "x": 145.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.PlaceholderRTG,
        {
            "n": "Parachute",
            "p": {
                "x": 150.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "deploy_state": 0.0,
                "animation_state": 0.0,
                "temperature": "-Infinity"
            }
        } satisfies Part.Parachute,
        {
            "n": "Parachute Side",
            "p": {
                "x": 155.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "deploy_state": 0.0,
                "animation_state": 0.0
            }
        } satisfies Part.ParachuteSide,
        {
            "n": "Probe",
            "p": {
                "x": 160.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 2.0
            }
        } satisfies Part.Probe,
        {
            "n": "RCS",
            "p": {
                "x": 165.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.RCS,
        {
            "n": "A Adapter",
            "p": {
                "x": 170.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0
            }
        } satisfies Part.AAdapter,
        {
            "n": "A Base",
            "p": {
                "x": 175.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.ABase,
        {
            "n": "A Bulkhead",
            "p": {
                "x": 180.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0
            }
        } satisfies Part.ABulkhead,
        {
            "n": "A Eng Center",
            "p": {
                "x": 185.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use_v2": true,
                "gimbal_on": true
            }
        } satisfies Part.AEngCenter,
        {
            "n": "A Eng Side",
            "p": {
                "x": 190.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use_v2": true,
                "gimbal_on": true
            }
        } satisfies Part.AEngSide,
        {
            "n": "A Left Cover",
            "p": {
                "x": 195.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.ALeftCover,
        {
            "n": "A Right Cover",
            "p": {
                "x": 200.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.ARightCover,
        {
            "n": "A Separator",
            "p": {
                "x": 205.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "force_multiplier": 0.5
            }
        } satisfies Part.ASeparator,
        {
            "n": "A Tank",
            "p": {
                "x": 210.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0
            }
        } satisfies Part.ATank,
        {
            "n": "R Engine",
            "p": {
                "x": 215.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "engine_on": false,
                "heat_on__for_creative_use": true
            }
        } satisfies Part.REngine,
        {
            "n": "R Fuselage",
            "p": {
                "x": 220.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity"
        } satisfies Part.RFuselage,
        {
            "n": "R Separator",
            "p": {
                "x": 225.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 2.0,
                "width_b": 2.2000000476837158,
                "height": 0.0,
                "force_multiplier": 0.5
            }
        } satisfies Part.RSeparator,
        {
            "n": "R Tank",
            "p": {
                "x": 230.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0
            }
        } satisfies Part.RTank,
        {
            "n": "RA Capsule",
            "p": {
                "x": 235.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "deploy_state": 0.0,
                "animation_state": 0.0,
                "capsule_temp": "-Infinity",
                "shield_temp": "-Infinity"
            }
        } satisfies Part.RACapsule,
        {
            "n": "RA LES",
            "p": {
                "x": 240.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0,
                "sequence": 0.0
            },
            "B": {
                "auto_detach": true
            }
        } satisfies Part.RALES,
        {
            "n": "RA Retro",
            "p": {
                "x": 245.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "fuel_percent": 1.0,
                "sequence": 0.0
            },
            "B": {
                "auto_detach": true
            }
        } satisfies Part.RARetro,
        {
            "n": "Separator",
            "p": {
                "x": 250.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "width": 2.0,
                "width_b": 2.0,
                "height": 0.0,
                "height_max": 0.0,
                "force_percent": 0.5
            },
            "T": {
                "color_tex": ""
            }
        } satisfies Part.Separator,
        {
            "n": "Side Fuselage",
            "p": {
                "x": 255.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 2.0
            },
            "T": {
                "color_tex": "_",
                "shape_tex": "_"
            }
        } satisfies Part.SideFuselage,
        {
            "n": "Side Separator",
            "p": {
                "x": 260.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "force_percent": 0.5
            },
            "T": {
                "fragment": ""
            }
        } satisfies Part.SideSeparator,
        {
            "n": "Solar Array 2",
            "p": {
                "x": 265.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "state": 0.0,
                "state_target": 0.0
            }
        } satisfies Part.SolarArray2,
        {
            "n": "Solar Array 3",
            "p": {
                "x": 270.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "state": 0.0,
                "state_target": 0.0
            }
        } satisfies Part.SolarArray3,
        {
            "n": "Strut",
            "p": {
                "x": 275.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 0.5
            }
        } satisfies Part.Strut,
        {
            "n": "Strut 2",
            "p": {
                "x": 280.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "N": {
                "size": 8.0
            }
        } satisfies Part.Strut2,
        {
            "n": "Wheel Big",
            "p": {
                "x": 310.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "wheel_on": false
            }
        } satisfies Part.WheelBig,
        {
            "n": "Wheel Medium",
            "p": {
                "x": 315.0,
                "y": 0.0
            },
            "o": {
                "x": 1.0,
                "y": 1.0,
                "z": 0.0
            },
            "t": "-Infinity",
            "B": {
                "wheel_on": false
            }
        } satisfies Part.WheelMedium
    ],
    "stages": [],
    "rotation": 0.0,
    "offset": {
        "x": 0.0,
        "y": 0.0
    },
    "interiorView": true
};

asrt(isBlueprint(data));