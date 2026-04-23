import { setUser } from "@app/config";
import { createUser, selectUser } from "@app/db/queries/users";

export async function handlerRegister(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`no <username> was provided`);

    const userName: string = args[0];
    const foundUser = await selectUser(userName);
    if (foundUser !== undefined)
        throw new Error(`${userName} already exists`);

    const user = await createUser(userName);
    if (user === undefined)
        throw new Error(`Could not register user ${userName}`);

    setUser(user.name);
    console.log(`User ${user.name} has been registered!`);
}