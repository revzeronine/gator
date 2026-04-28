import { asc, eq, sql } from "drizzle-orm";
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

export async function getFeedById(id: string)
{
    const result = (await db.select()
                            .from(feeds)
                            .where(eq(feeds.id, id)))
                .at(0);
    return result;
}

export async function markFeedFetched(feed_id: string)
{
    const dateNow = new Date();
    const values = {
        lastFetchedAt: dateNow,
        updatedAt: dateNow,
    };

    await db.update(feeds)
            .set(values)
            .where(eq(feeds.id, feed_id));
}

export async function getNextFeedToFetch()
{
    const result = await db.select()
                           .from(feeds)
                           .orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`);
    return result.at(0);
}