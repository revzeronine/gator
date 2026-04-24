import { readConfig } from "@app/config";
import { createFeedFollow } from "@app/db/queries/feed_follow";
import { getFeed } from "@app/db/queries/feeds";
import { getUser } from "@app/db/queries/users";

export async function handlerFollow(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`usage: ${cmdName} <feed_url>`);

    const url = args[0];
    const config = readConfig();

    const user = await getUser(config.currentUserName);
    if (user === undefined)
        throw new Error(`User ${config.currentUserName} not found`)

    const feed = await getFeed(url);

    if (user !== undefined && feed !== undefined) {
        const feed_follow = await createFeedFollow(user.id, feed.id);
        if (feed_follow !== undefined) {
            console.log(`${feed_follow.userName} is now following ${feed_follow.feedName}!`);
            return;
        }
    }

    throw new Error("Something went wrong when trying to follow feed. No feed was followed");
}