import { readConfig } from "@app/config";
import { createFeedFollow } from "@app/db/queries/feed_follow";
import { createFeed } from "@app/db/queries/feeds";
import { getUser } from "@app/db/queries/users";
import { type User, type Feed } from "@app/db/schema";

export async function handlerAddFeed(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 2)
        throw new Error(`usage: ${cmdName} <name> <url>`);

    const config = readConfig();
    const user = await getUser(config.currentUserName);
    
    if (user === undefined)
        throw new Error("Please login with a user!");

    const feedName = args[0];
    const feedUrl = args[1];

    const feed = await createFeed(feedName, feedUrl, user.id);
    if (feed === undefined)
        throw new Error("Could not add feed");

    const feed_follow = await createFeedFollow(user.id, feed.id);
    if (feed_follow === undefined)
        throw new Error("Could not set user to follow feed");

    printFeed(user, feed);
}

function printFeed(user: User, feed: Feed)
{
    const formattedUser = JSON.stringify(user);
    console.log(`User:\n${formattedUser}`);

    const formattedFeed = JSON.stringify(feed);
    console.log(`Feed:\n ${formattedFeed}`);

}