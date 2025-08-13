import { readdirSync } from "fs";
import { extname, join } from "path";

export function asrt(condition: boolean) {
    if (!condition)
        throw new Error("Assertion Failed");
}

const dirs = [
    "blueprints",
    "settings",
    "util",
    "worlds",
    "custom_solar_systems"
];

for (const dir of dirs) {
    const dirPath = join(__dirname, dir);
    for (const filename of readdirSync(dirPath)) {
        if (extname(filename) !== ".js")
            continue;
        
        const filePath = join(dirPath, filename);
        try {
            require(filePath);
            console.log(`${dir}/${filename}: Pass`);
        } catch (e) {
            console.error(`${dir}/${filename}:`, e);
        }
    }
}