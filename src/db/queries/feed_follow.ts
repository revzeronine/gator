import { and, eq } from "drizzle-orm";

import { db } from "@app/db";
import { feed_follows, feeds, User, users } from "@app/db/schema";

export async function createFeedFollow(user_id: string, feed_id: string) 
{
    const result = (await db.insert(feed_follows)
                            .values({ user_id: user_id, feed_id: feed_id })
                            .returning())
                    .at(0);

    if (result !== undefined) {
        const [feed_follow] = await db.select({
            id: feed_follows.id, 
            createdAt: feed_follows.createdAt, 
            updatedAt: feed_follows.updatedAt,
            feedName: feeds.name,
            userName: users.name,
        }).from(feed_follows)
          .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
          .innerJoin(users, eq(feed_follows.user_id, users.id))
          .where(eq(feed_follows.id, result.id));
        return feed_follow;
    }
    return result;
}

export async function getFeedFollowsForUser(user_id: string)
{
    const result = await db.select({
        feedId: feeds.id,
        userId: users.id,
        feedName: feeds.name,
        userName: users.name,
    }).from(feed_follows)
      .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
      .innerJoin(users, eq(feed_follows.user_id, users.id))
      .where(eq(feed_follows.user_id, user_id));

    return result;
}

export async function removeFeedFollowForUser(user: User, url: string)
{
    const [feed_follows_join] = await db.select({
        feedId: feeds.id,
        userId: users.id, 
    }).from(feed_follows)
      .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
      .innerJoin(users, eq(feed_follows.user_id, users.id))
      .where(and(
        eq(users.id, user.id),
        eq(feeds.url, url),
      ));

    if (feed_follows !== undefined) {
        await db.delete(feed_follows)
                .where(and(
                    eq(feed_follows.feed_id, feed_follows_join.feedId),
                    eq(feed_follows.user_id, feed_follows_join.userId),
                ));
    }
}