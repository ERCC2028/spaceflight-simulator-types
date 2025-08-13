export type AskRate = "True" | "False";

export function isAskRate(val: unknown): val is AskRate {
    return  val === "True" || val === "False";
}   