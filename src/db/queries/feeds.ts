import { eq } from "drizzle-orm";
import { db } from "@app/db";
import { feeds } from "@app/db/schema";

export async function createFeed(name: string, url: string, user_id: string) 
{
    const result = (await db.insert(feeds)
                            .values({ name: name, url: url, user_id: user_id})
                            .returning())
                    .at(0);
    return result;
}

export async function getFeeds()
{
    const result = await db.select().from(feeds);
    return result;
}

export async function getFeed(url: string)
{
    const result = (await db.select()
                           .from(feeds)
                           .where(eq(feeds.url, url)))
                    .at(0);
    return result;
}