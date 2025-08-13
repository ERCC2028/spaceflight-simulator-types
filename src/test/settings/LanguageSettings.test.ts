import { DefaultLanguages, isLanguageSettings, LanguageSettings } from "../../settings";
import { asrt } from "../index.test";

const data: LanguageSettings = {
    "name": DefaultLanguages.FRENCH,
    "custom": false
};

asrt(isLanguageSettings(data));