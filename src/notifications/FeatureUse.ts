import { isObject, isUInt, UInt } from "../util"

export interface FeatureUse {
	features: {
		Symmetry: {
			timesUsed: UInt
		},
		Stages: {
			timesUsed: UInt
		},
		AreaSelect: {
			timesUsed: UInt
		},
		DoubleClickSelect: {
			timesUsed: UInt
		}
	}
}

export function isFeatureUse(val: unknown): val is FeatureUse {
	return (
		isObject<FeatureUse>(val) &&
		isObject(val.features) &&
		isObject(val.features.Symmetry) &&
		isUInt(val.features.Symmetry.timesUsed) &&
		isObject(val.features.Stages) &&
		isUInt(val.features.Stages.timesUsed) &&
		isObject(val.features.AreaSelect) &&
		isUInt(val.features.AreaSelect.timesUsed) &&
		isObject(val.features.DoubleClickSelect) &&
		isUInt(val.features.DoubleClickSelect.timesUsed)
	)
}