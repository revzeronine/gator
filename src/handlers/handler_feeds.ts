import { getFeeds } from "@app/db/queries/feeds";
import { getUserById } from "@app/db/queries/users";

export async function handlerFeeds(cmdName: string, ...args: string[]): Promise<void>
{
    const feeds = await getFeeds();
    console.log("--- Feeds ---");
    for (const feed of feeds) {
        const user = await getUserById(feed.user_id);

        console.log(`${feed.name}: `);
        console.log(`   URL: ${feed.url}`);
        console.log(`   Added By: ${user !== undefined ? user.name : ""}`);
    }
}