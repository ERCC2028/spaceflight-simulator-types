import { isInEnum, isObject } from "../../util";

export interface PartTexture {
    fragment?: PartTexture.FragmentLike; // Pieces qui ont différentes textures et qui se séparent (fairings et separators)
    color_tex?: PartTexture.ColorLike;
    shape_tex?: PartTexture.ShapeLike;
    shade_tex?: PartTexture.ShapeLike;
}

export function isPartTexture(val: unknown): val is PartTexture {
    return (
        PartTexture.isBody(val) ||
        PartTexture.isSeparator(val) ||
        PartTexture.isSideSeparator(val) ||
        PartTexture.isFairing(val) ||
        PartTexture.isFairingCone(val)
    );
}

export namespace PartTexture {
    export enum Fragment {
        DEFAULT = "",
        LEFT = "left",
        RIGHT = "right"
    }

    export type FragmentLike = `${Fragment}`;

    export function isFragment(val: unknown): val is Fragment {
        return isInEnum<Fragment>(val, Fragment);
    }

    export enum Color {
        DEFAULT = "_",
        DEFAULT_SEPARATOR = "",

        COLOR_WHITE = "Color_White",
        COLOR_GRAY = "Color_Gray",
        COLOR_BLACK = "Color_Black",
        COLOR_ORANGE = "Color_Orange",

        METAL = "Metal",
        METAL_2 = "Metal_2",
        METAL_3 = "Metal_3",
        METAL_4 = "Metal_4",

        PATTERN_BARS = "Pattern_Bars",
        PATTERN_BARS_BAND = "Pattern_Bars_Band",
        PATTERN_BARS_HALF = "Pattern_Bars_Half",
        PATTERN_SQUARES = "Pattern_Squares",
        PATTERN_CONE = "Pattern_Cone",
        PATTERN_HALF = "Pattern_Half",

        ARRAY = "Array",
        ARROWS = "Arrows",
        NOZZLE_2 = "Nozzle_2",
        NOZZLE_3 = "Nozzle_3",
        STRUT_GRAY = "Strut_Gray",
        STRUT_GRAY_2 = "Strut_Gray_2",

        SV_S1_USA = "SV_S1_USA",
        SV_S1_FLAG = "SV_S1_Flag",
        SV_S2 = "SV_S2",
        SV_S3 = "SV_S3",
        GOLD_FOIL = "Gold_Foil",

        R_USA_Skin = "R USA - Skin",
        R_USA_0 = "R USA 0",
        R_USA_1 = "R USA 1",
        R_Stripes = "R Stripes",
        R_Stripes_1 = "R Stripes 1",
        R_Stripes_2 = "R Stripes 2",
        A_USA = "A USA"
    }

    export type ColorLike = `${Color}`;

    export function isColor(val: unknown): val is Color {
        return isInEnum<Color>(val, Color);
    }

    export enum Shape {
        DEFAULT = "_",

        FLAT = "Flat",
        FLAT_SMOOTH = "Flat Smooth",
        FLAT_SMOOTH_4 = "Flat Smooth 4",
        FLAT_FACES = "Flat Faces",

        EDGES_SMOOTH = "Edges Smooth",
        EDGES_FACES = "Edges Faces",
        EDGES_FACES_BOTTOM = "Edges Faces Bottom",
        EDGES_FACES_TOP = "Edges Faces Top",
        EGDES_THIN = "Egdes Thin",
        EDGES_THIN_TOP = "Edges Thin Top",
        EDGES_THIN_BOTTOM = "Edges Thin Bottom",

        HALF_RIVETS = "Half Rivets",
        RIVETS = "Rivets",

        METAL_BANDS = "Metal Bands",
        INTERSTAGE = "Interstage",
        INTERSTAGE_FULL = "Interstage Full",
        FAIRING = "Fairing",
        FAIRING_EDGES = "Fairing Edges",
        NOZZLE_4 = "Nozzle_4",
        RA_CAPSULE_1 = "RA Capsule 1",
        RA_CAPSULE_2 = "RA Capsule 2",
        STRUT = "Strut",
        STRUT_2 = "Strut 2",
        STRUT_3 = "Strut 3"
    }

    export type ShapeLike = `${Shape}`;

    export function isShape(val: unknown): val is Shape {
        return isInEnum<Shape>(val, Shape);
    }

    export interface Body extends PartTexture { // Cone, Fuel Tank, Fuselage, Base
        fragment?: undefined;
        color_tex: PartTexture.ColorLike;
        shape_tex: PartTexture.ShapeLike;
        shade_tex?: undefined;
    }

    export function isBody(val: unknown): val is Body {
        return (
            isObject<Body>(val) &&
            isColor(val.color_tex) &&
            isShape(val.shape_tex)
        );
    }

    export interface Separator extends PartTexture {
        fragment?: undefined;
        color_tex: PartTexture.ColorLike;
        shape_tex?: undefined;
        shade_tex?: undefined;
    }

    export function isSeparator(val: unknown): val is Separator {
        return (
            isObject<Separator>(val) &&
            isColor(val.color_tex)
        );
    }

    export interface SideSeparator extends PartTexture {
        fragment: PartTexture.FragmentLike;
        color_tex?: undefined;
        shape_tex?: undefined;
        shade_tex?: undefined;
    }

    export function isSideSeparator(val: unknown): val is SideSeparator {
        return (
            isObject<SideSeparator>(val) &&
            isFragment(val.fragment)
        );
    }

    export interface Fairing extends PartTexture {
        fragment: PartTexture.FragmentLike;
        color_tex: PartTexture.ColorLike;
        shape_tex: PartTexture.ShapeLike;
        shade_tex?: undefined;
    }

    export function isFairing(val: unknown): val is Fairing {
        return (
            isObject<Fairing>(val) &&
            isFragment(val.fragment) &&
            isColor(val.color_tex) &&
            isShape(val.shape_tex)
        );
    }

    export interface FairingCone extends PartTexture {
        fragment: PartTexture.FragmentLike;
        color_tex: PartTexture.ColorLike;
        shape_tex?: undefined;
        shade_tex: PartTexture.ShapeLike;
    }

    export function isFairingCone(val: unknown): val is FairingCone {
        return (
            isObject<FairingCone>(val) &&
            isFragment(val.fragment) &&
            isColor(val.color_tex) &&
            isShape(val.shade_tex)
        );
    }
}