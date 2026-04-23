import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl: string;
    currentUserName: string;
};

export function setUser(user: string): void
{
    const config: Config = readConfig();
    config.currentUserName = user;
    writeConfig(config);
}

export function readConfig(): Config
{
    const configFullPath = getConfigFilePath();

    try {
        const fileData = fs.readFileSync(configFullPath, "utf-8");
        const rawConfig = JSON.parse(fileData);

        return validateConfig(rawConfig);
    }
    catch (err) {
        if (err instanceof Error)
            throw new Error(`Error while trying to read config: ${err.message}`);
        else
            throw new Error(`Unknown error while trying to read config: ${err}`);
    }
}

function getConfigFilePath(): string
{
    const configFileName = ".gatorconfig.json";
    return path.join(os.homedir(), configFileName);
}

function writeConfig(cfg: Config): void
{
    const configFullPath = getConfigFilePath();

    const rawConfig = {
        db_url: cfg.dbUrl, 
        current_user_name: cfg.currentUserName,
    };

    try {
        const fileData = JSON.stringify(rawConfig, null, 4);
        fs.writeFileSync(configFullPath, fileData);
    }
    catch (err) {
        if (err instanceof Error)
            throw new Error(`Error while trying to write config: ${err.message}`);
        else
            throw new Error(`Unknown error while trying to write config: ${err}`);
    }
}

function validateConfig(rawConfig: any): Config
{
    if (!("db_url" in rawConfig))
        throw new Error("Config file must contain 'db_url'");

    if (typeof rawConfig.db_url !== "string")
        throw new Error("'db_url' must be a string");

    if (!("current_user_name" in rawConfig))
        throw new Error("Config file must contain 'current_user_name'");

    if (typeof rawConfig.current_user_name !== "string")
        throw new Error("'current_user_name' must be a string");

    const config = {
        dbUrl: rawConfig.db_url, 
        currentUserName: rawConfig.current_user_name,
    };

    return config;
}