import { resetUsers } from "@app/db/queries/users";

export async function handlerReset(cmdName: string, ...args: string[]): Promise<void>
{
    const users = await resetUsers();
    if (users.length !== 0)
        throw new Error("Could not reset users table");

    console.log("Successfully reset all user records");
}