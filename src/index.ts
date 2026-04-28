import { type CommandRegistry, registerCommand, runCommand } from "@app/commands";

import { handlerLogin } from "@app/handlers/handler_login";
import { handlerRegister } from "@app/handlers/handler_register";
import { handlerReset } from "@app/handlers/handler_reset";
import { handlerUsers } from "@app/handlers/handler_users";
import { handlerAgg } from "@app/handlers/handler_agg";
import { handlerAddFeed } from "@app/handlers/handler_addfeed";
import { handlerFeeds } from "@app/handlers/handler_feeds";
import { handlerFollow } from "@app/handlers/handler_follow";
import { handlerFollowing } from "@app/handlers/handler_following";
import { middlewareLoggedIn } from "@app/middleware";
import { handlerUnfollow } from "@app/handlers/handler_unfollow";
import { handlerBrowse } from "@app/handlers/handler_browse";

async function main() {
    const args = process.argv.slice(2);
    if (args.length === 0) {
        console.error("Not enough arguments were provided");
        process.exit(1);
    }

    const command = args[0];
    const command_args = args.slice(1);

    const registry: CommandRegistry = {};
    registerCommand(registry, "login", handlerLogin);
    registerCommand(registry, "register", handlerRegister);
    registerCommand(registry, "reset", handlerReset);
    registerCommand(registry, "users", handlerUsers);
    registerCommand(registry, "agg", handlerAgg);
    registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
    registerCommand(registry, "feeds", handlerFeeds);
    registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
    registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
    registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
    registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));

    try {
        await runCommand(registry, command, ...command_args);
    }
    catch (err) {
        const message: string = `Error while trying to run ${command}:`;
        if (err instanceof Error) {
            console.error(`${message} ${err.message}`);
        }
        else {
            console.error(`${message} ${err}`);
        }
        process.exit(1);
    }

    process.exit(0);
}

main();