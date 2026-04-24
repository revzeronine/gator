import { getFeedFollowsForUser } from "@app/db/queries/feed_follow";
import { User } from "@app/db/schema";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) 
{
    const feed_follows = await getFeedFollowsForUser(user.id);
    if (feed_follows.length === 0) {
        console.log(`${user.name} does not follow any feeds`);
    }
    else {
        for (const feed_follow of feed_follows) {
            console.log(`- ${feed_follow.feedName}`);
        }
    }
}