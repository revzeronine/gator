import { getNextFeedToFetch, markFeedFetched } from "@app/db/queries/feeds";
import { createPost, getPostByUrl } from "@app/db/queries/posts";
import { fetchFeed } from "@app/rss";

export async function handlerAgg(cmdName: string, ...args: string[]): Promise<void>
{
    if (args.length !== 1)
        throw new Error(`usage: ${cmdName} <time_between_reqs>`);

    const timeBetweenReqs = parseDuration(args[0]);

    console.log(`Collecting feeds every ${timeBetweenReqs}ms`);

    const handleError = (err: unknown) => {
        if (err instanceof Error)
            throw new Error(`Error: ${err.message}`)
        else
            throw new Error(`Unknown Error: ${err}`)
    };

    scrapeFeeds().catch(handleError);

    const interval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, timeBetweenReqs);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

export async function scrapeFeeds(): Promise<void>
{
    const nextFeed = await getNextFeedToFetch();
    if (nextFeed !== undefined) {
        markFeedFetched(nextFeed.id);
        const feed = await fetchFeed(nextFeed.url);

        console.log(`Fetched feed ${nextFeed.name} with ${feed.channel.item.length} posts`);

        for (const item of feed.channel.item) {
            const foundPost = await getPostByUrl(item.link);
            if (foundPost === undefined)
                createPost(nextFeed, item);
        }
    }
    else {
        console.log("No feeds to fetch");
    }
}

export function parseDuration(durationStr: string): number
{
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    
    if (match !== null && match[0]) {
        let time = Number.parseInt(match[1]);
        const type = match[2];
        if (type === "s")
            time *= 1000;
        else if (type === "m")
            time *= 1000 * 60;
        else if (type === "h")
            time *= 1000 * 60 * 60;

        return time;
    }

    throw new Error("Malformed time str");
}