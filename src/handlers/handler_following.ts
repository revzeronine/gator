import { readConfig } from "@app/config";
import { getFeedFollowsForUser } from "@app/db/queries/feed_follow";
import { getUser } from "@app/db/queries/users";

export async function handlerFollowing(cmdName: string, ...args: string[]) 
{
    const config = readConfig();
    const user = await getUser(config.currentUserName);

    if (user !== undefined) {
        const feed_follows = await getFeedFollowsForUser(user.id);
        for (const feed_follow of feed_follows) {
            console.log(`- ${feed_follow.feedName}`);
        }

        return;
    }

    throw new Error("User does not exist");
}