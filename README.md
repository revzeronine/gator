# gator

gator is a CLI application for managing RSS Feeds

## Requirements

- `npm`
- `postgresql`

## Setup

Before using the app, you need to make sure of some things first

First, you must set up the database with
```
npm run migrate
```

Second, create a config file on the root of your user directory named `.gatorconfig.json` with the following structure:
```
{
    "db_url": "<your postgres connection url>",
    "current_user_name": ""
}
```

Finally, register a user with
```
npm run start register <user_name>
```

## Usage

Run the following command on the repo's root directory

```
npm run start <command>
```

Replacing `<command>` with any of these commands

- `login`
- `register`
- `reset`
- `users`
- `agg`
- `addfeed`
- `feeds`
- `follow`
- `following`
- `unfollow`
- `browse`