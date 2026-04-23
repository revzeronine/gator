import { readConfig } from "@app/config";
import { getUsers } from "@app/db/queries/users";

export async function handlerUsers(cmdName: string, ...args: string[]): Promise<void>
{
    const users = await getUsers();
    const config = readConfig();
    for (const user of users) {
        console.log(`* ${user.name}${config.currentUserName === user.name ? " (current)" : ""}`);
    }
}