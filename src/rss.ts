import { XMLParser } from "fast-xml-parser";

export type RSSFeed = {
    channel: RSSChannel;
};

export type RSSChannel = {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
};

type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};

export async function fetchFeed(feedUrl: string): Promise<RSSFeed>
{
    const response = await fetch(feedUrl, {
                                    method: "GET",
                                    mode: "cors",
                                    headers: {
                                        "User-Agent": "gator",
                                        accept: "application/rss+xml",
                                    }
                                });
    
    if (!response.ok)
        throw new Error(`failed to fetch feed: ${response.status} ${response.statusText}`);

    const xmlfeed = await response.text();
    const parser: XMLParser = new XMLParser({ processEntities: false });

    const rawFeed = parser.parse(xmlfeed);

    const channel: RSSChannel | undefined = rawFeed.rss?.channel;

    if (channel === undefined)
        throw new Error("no channel tag found");

    if (channel.title === undefined || 
        channel.link === undefined || 
        channel.description === undefined ||
        channel.item === undefined)
        throw new Error("no valid channel tag found");

    const rssItems: RSSItem[] = [];

    if (Array.isArray(channel.item)) {
        for (const item of channel.item) {
            if (item.title !== undefined && 
                item.link !== undefined && 
                item.description !== undefined && 
                item.pubDate !== undefined) {

                const rssItem: RSSItem = {
                    title: item.title,
                    link: item.link,
                    description: item.description,
                    pubDate: item.pubDate,
                };
                rssItems.push(rssItem);
            }
        }
    }

    const feed: RSSFeed = {
        channel: {
            title: rawFeed.channel.title,
            link: rawFeed.channel.link,
            description: rawFeed.channel.description,
            item: rssItems,
        }
    };

    return feed;
}