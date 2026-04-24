import { setUser } from "@app/config";
import { getUser } from "@app/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`no <username> was provided`);

    const userName: string = args[0];

    const foundUser = await getUser(userName);
    if (foundUser === undefined)
        throw new Error(`${userName} does not exist`);

    setUser(userName);
    console.log(`User ${userName} has been set!`);
}