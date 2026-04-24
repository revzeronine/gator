import { CommandHandler, UserCommandHandler } from "@app/commands";
import { readConfig } from "@app/config";
import { getUser } from "./db/queries/users";

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler
{
    return async (cmdName: string, ...args: string[]): Promise<void> => {
        const config = readConfig();
        const userName = await getUser(config.currentUserName);
        if (userName === undefined) {
            throw new Error(`User ${userName} not found`);
        }

        await handler(cmdName, userName, ...args);
    };
}