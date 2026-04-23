import { setUser } from "@app/config";
import { selectUser } from "@app/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`no <username> was provided`);

    const user: string = args[0];
    const foundUser = await selectUser(user);
    if (foundUser === undefined)
        throw new Error(`${user} does not exist`);

    setUser(user);
    console.log(`User ${user} has been set!`);
}