import { fetchFeed } from "@app/rss";

export async function handlerAgg(cmdName: string, ...args: string[]): Promise<void>
{
    const feed = await fetchFeed("https://www.wagslane.dev/index.xml");

    for (const item of feed.channel.item) {
        console.log(item.title);
        console.log(item.description);
    }
}