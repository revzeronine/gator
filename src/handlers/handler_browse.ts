import { getPostsForUser } from "@app/db/queries/posts";
import { type User } from "@app/db/schema";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]): Promise<void>
{
    let limit: number = 2;
    if (args.length >= 1) {
        if (!args[0].match(/\d+/))
            throw new Error(`usage: ${cmdName} [limit]`);
        
        limit = Number.parseInt(args[0]);
    }

    const posts = await getPostsForUser(user, limit);

    for (const post of posts) {
        console.log("-----");
        console.log(`Title: ${post.title}`);
        console.log(`Published Date: ${post.publishedAt}`);
        console.log(`Description: ${post.description}`);
        console.log("-----");
    }
}