import { desc, eq, inArray } from "drizzle-orm";

import { type RSSItem } from "@app/rss";

import { db } from "@app/db";
import { type Feed, type Post, posts, type User } from "@app/db/schema";
import { getFeedFollowsForUser } from "@app/db/queries/feed_follow";

export async function createPost(feed: Feed, post: RSSItem)
{
    // TODO: decode html entities from posts.title and posts.description
    const result = (await db.insert(posts)
                            .values({
                                title: post.title,
                                url: post.link,
                                description: post.description,
                                publishedAt: new Date(Date.parse(post.pubDate)),
                                feedId: feed.id
                            })
                            .returning())
                    .at(0);
    return result;
}

export async function getPostByUrl(url: string): Promise<Post | undefined>
{
    const result = await db.select()
                           .from(posts)
                           .where(eq(posts.url, url));
    return result.at(0);
}

export async function getPostsForUser(user: User, limit: number): Promise<Post[]>
{
    const feedFollows = await getFeedFollowsForUser(user.id);
    const userPosts: Post[] = [];

    const feedIds = feedFollows.map(item => item.feedId);

    const feedPosts = await db.select()
                                .from(posts)
                                .where(inArray(posts.feedId, feedIds))
                                .orderBy(desc(posts.publishedAt))
                                .limit(limit);

    for (const post of feedPosts)
        userPosts.push(post);

    return userPosts;
}