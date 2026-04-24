import { eq } from "drizzle-orm";
import { db } from "@app/db";
import { User, users } from "@app/db/schema";

export async function createUser(name: string) 
{
    const result = (await db.insert(users)
                            .values({ name: name })
                            .returning())
                    .at(0);
    return result;
}

export async function getUser(name: string): Promise<User | undefined>
{
    const result = (await db.select()
                            .from(users)
                            .where(eq(users.name, name)))
                    .at(0);
    return result;
}

export async function getUserById(uuid: string)
{
    const result = (await db.select()
                           .from(users)
                           .where(eq(users.id, uuid)))
                   .at(0);
    return result;
    
}


export async function getUsers()
{
    const result = await db.select().from(users);
    return result;
}

export async function resetUsers()
{
    const result = await db.delete(users);
    return result;
}