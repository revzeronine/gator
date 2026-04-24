import { createFeedFollow } from "@app/db/queries/feed_follow";
import { getFeed } from "@app/db/queries/feeds";
import { User } from "@app/db/schema";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`usage: ${cmdName} <feed_url>`);

    const url = args[0];
    const feed = await getFeed(url);

    if (feed !== undefined) {
        const feed_follow = await createFeedFollow(user.id, feed.id);
        if (feed_follow !== undefined) {
            console.log(`${feed_follow.userName} is now following ${feed_follow.feedName}!`);
            return;
        }
    }

    throw new Error(`No feed with URL ${url} was found`);
}