import { type CommandRegistry, registerCommand, runCommand } from "@app/commands";

import { handlerLogin } from "@app/handlers/handler_login";
import { handlerRegister } from "@app/handlers/handler_register";
import { handlerReset } from "./handlers/handler_reset";
import { handlerUsers } from "./handlers/handler_users";
import { handlerAgg } from "./handlers/handler_agg";
import { handlerAddFeed } from "./handlers/handler_addfeed";
import { handlerFeeds } from "./handlers/handler_feeds";
import { handlerFollow } from "./handlers/handler_follow";
import { handlerFollowing } from "./handlers/handler_following";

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
    registerCommand(registry, "addfeed", handlerAddFeed);
    registerCommand(registry, "feeds", handlerFeeds);
    registerCommand(registry, "follow", handlerFollow);
    registerCommand(registry, "following", handlerFollowing);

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