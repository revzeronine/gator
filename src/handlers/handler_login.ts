import { setUser } from "@app/config";

export function handlerLogin(cmdName: string, ...args: string[]): void
{
    if (args.length !== 1)
        throw new Error(`no <username> was provided`);

    const user: string = args[0];
    setUser(user);
    console.log(`User ${user} has been set!`);
}