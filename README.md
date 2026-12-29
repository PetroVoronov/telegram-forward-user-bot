# Telegram Forward User Bot

[![Docker Image Version](https://img.shields.io/docker/v/petrovoronov/telegram-forward-user-bot)](https://hub.docker.com/r/petrovoronov/telegram-forward-user-bot)
[![Docker Pulls](https://img.shields.io/docker/pulls/petrovoronov/telegram-forward-user-bot)](https://hub.docker.com/r/petrovoronov/telegram-forward-user-bot)
[![GitHub license](https://img.shields.io/github/license/PetroVoronov/telegram-forward-user-bot)](LICENSE)
[![GitHub last commit](https://img.shields.io/github/last-commit/PetroVoronov/telegram-forward-user-bot)](https://github.com/PetroVoronov/telegram-forward-user-bot/commits/main)
[![GitHub issues](https://img.shields.io/github/issues/PetroVoronov/telegram-forward-user-bot)](https://github.com/PetroVoronov/telegram-forward-user-bot/issues)
[![GitHub pull requests](https://img.shields.io/github/issues-pr/PetroVoronov/telegram-forward-user-bot)](https://github.com/PetroVoronov/telegram-forward-user-bot/pulls)

## About

A Telegram user bot that forwards messages between chats, groups, and channels using the MTProto API Telegram client library [teleproto](https://github.com/sanyok12345/teleproto) forked from [gramjs](https://github.com/gram-js/gramjs).

Fully configurable via an intuitive bot menu, using [Telegram Menu Automated](https://github.com/PetroVoronov/telegram-menu-from-structure).

## Description

This package provides a functionality to forward messages between chats/groups/channels using a Telegram API to work as a user.
It has a built-in bot to configure the behavior of the user instance.
The bot can be used to configure:

- the common parameters, such as setting the refresh interval, the number of columns in a row, the text summary max length, the space between columns, the max buttons on a "page", and additional users.
- The forwarding rules itself, such as the source chat and the destination chat, including the separate topics for "forums" and "super groups", and keywords or phrases to filter messages.

## Table of Contents

- [Telegram Forward User Bot](#telegram-forward-user-bot)
  - [About](#about)
  - [Description](#description)
  - [Table of Contents](#table-of-contents)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
    - [Docker image installation](#docker-image-installation)
    - [Node.js installation from the source code](#nodejs-installation-from-the-source-code)
  - [Basic configuration parameters](#basic-configuration-parameters)
    - [Environment variables in case of working as telegram user (default)](#environment-variables-in-case-of-working-as-telegram-user-default)
  - [Command Line Options](#command-line-options)
  - [Running](#running)
    - [User login](#user-login)
      - [Login via QR code](#login-via-qr-code)
      - [Repeated login](#repeated-login)
    - [Running in Docker](#running-in-docker)
      - [Docker Volumes](#docker-volumes)
      - [Docker first run](#docker-first-run)
      - [Docker next runs](#docker-next-runs)
      - [Docker repeated login](#docker-repeated-login)
    - [Docker Compose](#docker-compose)
    - [Running Locally, i.e. via Node.js](#running-locally-ie-via-nodejs)
  - [Configuration via Telegram Bot Menu](#configuration-via-telegram-bot-menu)
    - [Accessing the Bot Menu](#accessing-the-bot-menu)
    - [Configuration Options](#configuration-options)
      - [Menu Language](#menu-language)
      - [Refresh Interval](#refresh-interval)
      - [Resubscribe Interval](#resubscribe-interval)
      - [Max Columns in Row](#max-columns-in-row)
      - [Text Summary Max Length](#text-summary-max-length)
      - [Space Between Columns](#space-between-columns)
      - [Max Buttons on "Page"](#max-buttons-on-page)
      - [Additional Users](#additional-users)
    - [Forwarding Rules](#forwarding-rules)
      - [Rule Configuration](#rule-configuration)
      - [Label](#label)
      - [Status](#status)
      - [Rule mode](#rule-mode)
      - [Exact message mode](#exact-message-mode)
      - [Process reply on forwarded message](#process-reply-on-forwarded-message)
      - [Process edits of forwarded message](#process-edits-of-forwarded-message)
      - [Anti fast edit delay](#anti-fast-edit-delay)
      - [Process missed messages](#process-missed-messages)
      - [Source Chat Section](#source-chat-section)
        - [Source chat type](#source-chat-type)
        - [Source name](#source-name)
        - [Source topic](#source-topic)
      - [Destination Chat Section](#destination-chat-section)
        - [Destination chat type](#destination-chat-type)
        - [Destination name](#destination-name)
        - [Destination topic](#destination-topic)
      - [Filtering - Keywords groups](#filtering---keywords-groups)
  - [License](#license)
  - [Author](#author)

## Prerequisites

Node.js or Docker installed.

- Node.js (version 22.12 or later) and npm (version 7 or later)
- Docker, for running in a container

## Installation

### Docker image installation

```sh
docker pull petrovoronov/telegram-forward-user-bot
```

### Node.js installation from the source code

1. Use the repository

   - Clone the repository:

   ```sh
   git clone https://github.com/PetroVoronov/telegram-forward-user-bot.git
   cd telegram-forward-user-bot
   ```

   - Or download the source code from the [latest release](https://github.com/PetroVoronov/telegram-forward-user-bot/releases/latest) and extract it. For example, for the version 1.4.5:

   ```sh
   wget https://github.com/PetroVoronov/telegram-forward-user-bot/archive/refs/tags/v1.4.5.tar.gz    # download the source code
   tar -xzf v1.4.5.tar.gz    # extract the source code
   cd telegram-forward-user-bot-1.4.5    # change the directory
   ```

   or

   ```sh
   curl -L https://github.com/PetroVoronov/telegram-forward-user-bot/archive/refs/tags/v1.4.5.tar.gz | tar -xz    # download and extract the source code
   cd telegram-forward-user-bot-1.4.5    # change the directory
   ```

2. Install the dependencies:

   ```sh
   npm install
   ```

## Basic configuration parameters

Basic configuration parameters - i.e. Telegram API credentials and Bot authentication token should be set on first run. It can be passed as environment variables, or you can skip it and application will ask you to enter it interactively.

After the first run, the configuration will be stored in the configuration in the application data directory: `data/`.

### Environment variables in case of working as telegram user (default)

```sh
export TELEGRAM_USER_API_ID=your_telegram_api_id
export TELEGRAM_USER_API_HASH=your_telegram_api_hash
export TELEGRAM_BOT_AUTH_TOKEN=your_telegram_bot_auth_token
```

**Notices**:

- Take in account that environment variables have a higher priority than the data stored in the configuration file. So, if you pass the environment variables, the configuration file will be overwritten by the data from environment variables.

- Additionally, you have to keep in mind that the Telegram API credentials will be used to authenticate the user instance and on the first run the application will ask you to log in the Telegram account - see [User login](#user-login).

## Command Line Options

The Telegram Forward User Bot supports several command line options to customize its behavior. Below are the available options:

| Option                   | Short | Description                                                | Type    | Default | Required |
| ------------------------ | ----- | ---------------------------------------------------------- | ------- | ------- | -------- |
| `--refresh-interval`     | `-r`  | Refresh information from Telegram servers, in seconds.     | number  | 300     | No       |
| `--resubscribe-interval` | `-s`  | Resubscribe on changes in sources chats, in minutes.       | number  | 60      | No       |
| `--no-bot`               | `-b`  | Start without the bot instance.                            | boolean | false   | No       |
| `--login-qr`             |       | Log in the user via QR code instead of the login code.     | boolean | false   | No       |
| `--debug`                | `-d`  | Enable debug level logging.                                | boolean | false   | No       |
| `--plain-logs`           |       | Disable ANSI color codes in log output.                    | boolean | false   | No       |
| `--no-debug-cache`       |       | Disable debug level logging for the Cache instance.        | boolean | false   | No       |
| `--no-debug-menu`        |       | Disable debug level logging for the Menu instance.         | boolean | false   | No       |
| `--debug-client-user`    |       | Enable debug level logging for the client "user" instance. | boolean | false   | No       |
| `--debug-client-bot`     |       | Enable debug level logging for the client "bot" instance.  | boolean | false   | No       |
| `--command`              | `-c`  | Test menu command from the command line.                   | string  |         | No       |
| `--help`                 | `-h`  | Display help information.                                  | boolean | false   | No       |
| `--version`              | `-v`  | Display the version of the script.                         | boolean | false   | No       |

## Running

On first run the application will ask for user authentication and the missing configuration parameters interactively.

### User login

The application works as your Telegram user, so on the first run it has to log in your Telegram account. The session is stored in the `data/session` directory and is used on the next runs.

There are two ways to log in:

- **Login code** (default) - enter the phone number in international format (i.e. `+380XXXXXXXXX`). Telegram sends the code **not via SMS**, but to your Telegram app - see the chat "Telegram" (service notifications, with a blue checkmark). Then enter the code and the password, if two-step verification is enabled.
- **QR code** - see [Login via QR code](#login-via-qr-code). Recommended if the login code doesn't arrive.

**Notice:** Telegram sometimes doesn't deliver login codes to third-party applications at all, even if the code request is accepted. It is a known issue on the Telegram side, see i.e. [Telethon issue #4730](https://github.com/LonamiWebs/Telethon/issues/4730). In this case use the login via QR code.

#### Login via QR code

1. Start the application with the `--login-qr` option, or enter `qr` instead of the phone number when the application asks for it:

   ```sh
   npm start -- --login-qr
   ```

2. The application prints the QR code. Scan it in the Telegram app, where your account is already logged in: **Settings -> Devices -> Link Desktop Device**.
   The QR code is refreshed automatically every 30 seconds, until it is scanned.

3. Enter the password, if two-step verification is enabled.

The `--login-qr` option is used only when the login is needed, so it is safe to keep it in the command line for the next runs.

#### Repeated login

Telegram terminates sessions which are not used for a long time (by default - 6 months, see **Settings -> Privacy and Security -> Automatically terminate old sessions** in the Telegram app), or the session can be terminated manually in the list of active sessions. In this case the log contains the error like `AuthKeyUnregisteredError` and the application asks to log in again - just log in again as described above.

If the application is started without a terminal (i.e. Docker container without `-it`, or as a service) and the login or the API credentials are needed, it can't ask for them. In this case it stops with the exit code 1 and the instructions in the log, instead of waiting for the input. The only exception is the `--login-qr` option without two-step verification, as the QR code is printed to the log.

### Running in Docker

By default the application will run without any additional command-line options.

Due to the limitations of the Docker environment, the application will not be able to ask for the missing configuration parameters interactively. That's why you need to make a first run in interactive mode to provide the missing parameters.

#### Docker Volumes

**You must map the application data directory to the container:**

- `/app/data` - for the application data, including the configuration, the session and other current data. The mapping is mandatory!
  You can map it to any local directory on the host system or docker volume.

#### Docker first run

So, the first run should be like one of the following:

- to set all basic configuration parameters interactively:

  ```sh
  docker run -it --rm -v $(pwd)/data:/app/data --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot
  ```

- to set all basic configuration parameters via environment variables:

  ```sh
  docker run -it --rm -v $(pwd)/data:/app/data \
  -e TELEGRAM_USER_API_ID=your_telegram_api_id \
  -e TELEGRAM_USER_API_HASH=your_telegram_api_hash \
  -e TELEGRAM_BOT_AUTH_TOKEN=your_telegram_bot_auth_token \
  --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot
  ```

- If you want to pass additional command-line options, you can add them to the end of the command. For example, to set the refresh interval to 300 seconds and the resubscribe interval to 60 minutes:

  ```sh
  docker run -it --rm -v $(pwd)/data:/app/data \
  -e TELEGRAM_USER_API_ID=your_telegram_api_id \
  -e TELEGRAM_USER_API_HASH=your_telegram_api_hash \
  -e TELEGRAM_BOT_AUTH_TOKEN=your_telegram_bot_auth_token \
  --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot --refresh-interval 300 --resubscribe-interval 60
  ```

- to log in the Telegram user via QR code (see [Login via QR code](#login-via-qr-code)), add the `--login-qr` option. The QR code is printed in the terminal:

  ```sh
  docker run -it --rm -v $(pwd)/data:/app/data --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot --login-qr
  ```

The `-it` options are needed for the first run, to answer the questions of the application, i.e. the API credentials, the login code or the two-step verification password.

**Important notice: the command-line options are not stored, so pass them on every run.** The refresh and resubscribe intervals can be set permanently in the bot menu instead, see [Configuration Options](#configuration-options).

After the first run the API credentials, the bot token and the user session are stored in the `data` directory - please stop the container by pressing `Ctrl+C` and start it again with the commands from the next section.

#### Docker next runs

After the first run you don't have to pass the API credentials and the bot token again, they are read from the `data` directory. The command-line options have to be passed on every run, if you need them: add them to the end of the command.

To start the application, run the following command:

```sh
docker run -d -v $(pwd)/data:/app/data --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot
```

The same `data` directory has to be mapped on every run, otherwise the session and configuration are lost and the application will ask for them again.

To stop the application, run the following command:

```sh
docker stop telegram-forward-user-bot
```

#### Docker repeated login

If Telegram terminated the session (see [Repeated login](#repeated-login)), the container started in the background can't ask for the login code, so it stops with the instructions in the log (`docker logs telegram-forward-user-bot`). Log in again in the interactive mode, with the same `data` directory:

```sh
docker stop telegram-forward-user-bot
docker rm telegram-forward-user-bot
docker run -it --rm -v $(pwd)/data:/app/data --name telegram-forward-user-bot petrovoronov/telegram-forward-user-bot --login-qr
```

After the log message `User is authorized: true`, stop it by pressing `Ctrl+C` and start the container in the background again, as described in [Docker next runs](#docker-next-runs).

If two-step verification is not enabled for your account, the login via QR code works in the background container too: start it with the `--login-qr` option and scan the QR code from the container log:

```sh
docker logs -f telegram-forward-user-bot
```

### Docker Compose

To run the application using Docker Compose, create a `docker-compose.yml` file with the following content:

```yaml
services:
    telegram-forward-user-bot:
        image: petrovoronov/telegram-forward-user-bot
        volumes:
            - ./data:/app/data
        environment:
            - TELEGRAM_USER_API_ID=your_telegram_api_id
            - TELEGRAM_USER_API_HASH=your_telegram_api_hash
            - TELEGRAM_BOT_AUTH_TOKEN=your_telegram_bot_auth_token
```

Replace `./data` with the actual path on your system where you want to store the application data.

If you want to start the application with the additional command-line options, you can add them to the `command` section of the service definition.

```yaml
command: --refresh-interval 300 --resubscribe-interval 60
```

Then, run the following command to start the application:

```sh
docker compose up -d
```

This will start the application with the specified configuration parameters.

The first run (or the [repeated login](#repeated-login)) has to be interactive, to log in the Telegram user. Use `docker compose run`, it allows you to answer the questions of the application and shows the QR code:

```sh
docker compose run --rm telegram-forward-user-bot --login-qr
```

After the log message `User is authorized: true`, stop it by pressing `Ctrl+C` and start the application with `docker compose up -d`.

### Running Locally, i.e. via Node.js

1. Start with the default configuration:

   ```sh
   npm start
   ```

2. If you want to run the application in debug mode:

   ```sh
   npm run debug
   ```

3. If you want to pass additional command-line options, for example, to set the refresh interval to 300 seconds and the resubscribe interval to 60 minutes:

   ```sh
   npm start -- --refresh-interval 300 --resubscribe-interval 60
   ```

## Configuration via Telegram Bot Menu

The Telegram Forward User Bot can be configured directly through its interactive bot menu. Below are the steps and options available for configuration:

### Accessing the Bot Menu

1. Start the application.

2. Open Telegram and start a chat with your bot. The chat between a bot and user used by application to work with sources will be created after first start

3. Use the `/start` command to show the menu.

![Initial bot menu](docs/images/bot-menu-initial.png)

### Configuration Options

The bot menu provides several configuration options to customize the behavior of the bot.

![Bot menu configuration options](docs/images/bot-menu-configuration.png)

Below are the available options:

#### Menu Language

![Menu language configuration](docs/images/config-language.png)

Used to set the language of the menu. Currently, only four languages are supported: English, German, Ukrainian, and Russian.

#### Refresh Interval

Used to set the interval to refresh data from Telegram servers, in seconds. In some cases the "standard" subscription on changes in sources chats is not working properly, so this interval is used to refresh not only the list of available chats, but also the messages in the source chats.

![Configuration for refresh interval](docs/images/config-refresh-interval.png)

#### Resubscribe Interval

Used to set the interval to resubscribe on changes in sources chats, in minutes. The bot will try to resubscribe on changes in sources chats after this interval. Implemented to prevent the bot from losing the subscription on changes in sources chats.

![Configuration for resubscribe interval](docs/images/config-resubscribe-interval.png)

#### Max Columns in Row

Used to set the maximum count of columns in one row of the menu. Zero means that the bot will try to calculate the optimal count of columns in each row individually based on the value of the next parameter - [Text Summary Max Length](#text-summary-max-length).

![Configuration for max columns in a row](docs/images/config-max-columns.png)

#### Text Summary Max Length

Used to set the approximated max length of the text in one row of the menu. The bot will try to calculate the optimal count of columns based on this value and the value of the previous parameter - [Max Columns in Row](#max-columns-in-row).

![Configuration for text summary max length](docs/images/config-max-length.png)

#### Space Between Columns

Used to set the space between columns in the menu. The value is in characters.

![Configuration for space between columns](docs/images/config-space-between-columns.png)

#### Max Buttons on "Page"

![Configuration for max buttons on a page](docs/images/config-max-buttons-on-page.png)

Used to set the maximum count of buttons on one "page" or "screen" of the menu. If not all buttons fit on one "page", the bot will split them into multiple "pages", and the user will be able to navigate between them.

#### Additional Users

Used to add additional users to the bot. The primary user is the one who can access the bot menu and configure the bot. Additional users can be added to have an access to the bot menu and configure the bot as well.

![Configuration for additional users](docs/images/config-additional-users.png)

To add a new user, use the "Add" button.

![Adding a new user](docs/images/config-additional-users-add-new.png)

Then simply select the appropriate one from the list of available users. The list of available users is limited to the users known by the primary user.

### Forwarding Rules

The primary part of the bot menu is "Forwarding Rules". It is used to configure the rules for forwarding messages between chats/groups/channels. The rules are presented as a list (array) of submenu items.

Each item is a separate rule. The rule can be enabled or disabled. The rule can be configured to forward messages from the source chat to the destination chat. The rule can be configured to filter messages by keywords or phrases.

In the list each rule is presented by its label and status (enabled or disabled). The label is settable during configuration. The status is presented by the emoji: "✅" for enabled and "❌" for disabled.

![Forwarding Rules Menu](docs/images/bot-menu-forwarding-rules.png)

#### Rule Configuration

Each rule can be configured by the following parameters:

![Forwarding Rule Configuration](docs/images/fw-rules-forwarding-rule.png)

#### Label

The label of the rule. It is used to identify the rule in the list of rules.

![Rule Label Configuration](docs/images/fw-rules-fw-rule-label.png)

#### Status

**Status** - the status of the rule. The rule can be enabled or disabled. The rule will be applied only if it is enabled.

The rule with the source or destination topic is disabled automatically, if the topic is not available any more (i.e. it is deleted). In this case the bot sends you a notification.

#### Rule mode

- **By keywords** (default) - the rule forwards new messages, selected by the [keywords groups](#filtering---keywords-groups).
- **Exact message** - the rule follows one message, which is periodically edited in the source chat (e.g. a statistics or status post), see [Exact message mode](#exact-message-mode).

The menu hides the options of the other mode. They are kept and restored when the mode is switched back. Only the "Keywords groups" are always shown, but they are not used in the **Exact message** mode.

#### Exact message mode

The rule forwards the current version of one message, even if there are newer messages in the source chat. Each forwarded copy is a snapshot, i.e. it is not updated later.

| Option | Description | Default |
| --- | --- | --- |
| **Message** | Link to the message (`https://t.me/name/123` or `https://t.me/c/123456/123`, see "Copy Message Link" in the Telegram app), or its id. The link sets the source chat of the rule (and the topic, if the link contains it), see the notices below. | |
| **Trigger** | **On refresh** - when the message is edited, **On schedule** - at fixed times, or both. | On refresh |
| **Minimum interval (on refresh)** | Minimum time between the last forwarded copy (including one sent on schedule) and the next forward on refresh, in minutes. If the message is edited more often, its latest version is forwarded when the interval ends. | 60 |
| **Schedule (on schedule)** | Every 1, 5, 10, 15, 30 minutes, or 1, 2, 3, 6, 12, 24 hours. It is counted from midnight, i.e. "1 h" means 12:00, 13:00 and so on. | 1 h |
| **Schedule delay** | Delay of the forward on schedule, selected from the list: 0, 15, 30 seconds, or 1, 2, 3, 4, 5, 10, 15 minutes. Use it if the source updates the message a bit later than the scheduled time, e.g. "1 h" with the delay of 4 minutes forwards at 12:04, 13:04 and so on. | 0 sec |
| **Only if changed** | Skip the forward on schedule if the message is the same as the last forwarded one. | ON |
| **Compare image** | Forward the message also if only its image or file is changed. By default only the text is compared, as the same image can be uploaded again. A message without a text is always compared by its image or file. | OFF |
| **Replace previous** | Delete the previous forwarded copy after the new one is forwarded, to keep only the latest one in the destination chat. | OFF |

**Notices**:

- The source chat is set by the link only if your account has joined it, otherwise the bot sends you a notification. If only the id is entered, select the source chat in the menu.
- With the trigger **On refresh** the message is forwarded for the first time right after the rule is enabled.
- The rule is disabled automatically and the bot sends you a notification if the message is deleted.
- The schedule uses the local time zone. It is usually UTC in Docker, so set the `TZ` environment variable, e.g. `-e TZ=Europe/Kyiv`, if the schedule is longer than one hour.
- Changing any of these options disables the rule, so enable it again afterwards.

#### Process reply on forwarded message

The flag to process the reply to the forwarded message. If the flag is set, the bot will try to forward the reply to the forwarded message in the source chat to the destination chat.

#### Process edits of forwarded message

The flag to process the edits of the forwarded message. If the flag is set, the bot will try to forward the edits of the forwarded message in source chat to the destination chat.

#### Anti fast edit delay

The delay in seconds to prevent the fast edits of the forwarded message. If the delay is set, the bot will wait for the delay before forwarding the matched message to prevent a flood of messages in the destination chat.

![Anti fast edit delay configuration](docs/images/fw-rules-fw-rule-anti-fast-edit-delay.png)

#### Process missed messages

The count of missed messages to process. If the count is set, the bot will try to forward the missed matched messages in the source chat to the destination chat. Value "0" means that the bot will not try to forward the missed messages. Value is limited to 100. Value is equal to the history depth to look for missed messages.
Missed messages are the messages that were sent to the source chat while the bot was offline or the bot was not able to process them for some reason despite being subscribed to the source chat.

![Process missed messages configuration](docs/images/fw-rules-fw-rule-process-missed-messages.png)

#### Source Chat Section

The section to configure the source chat of the rule. The source chat is the chat where the bot will look for messages to forward.

##### Source chat type

The type of the source chat. The source chat can be a "User", "Bot", "Group", "Channel", or "Topic" of a super group or forum.

![Source chat type configuration](docs/images/fw-rules-fw-rule-source-chat-type.png)

##### Source name

The name of the source chat. In the menu it's represented by chat "Title" or "Username". It can be selected from the list of available chats, filtered by the type of the source chat.

![Source chat ID configuration](docs/images/fw-rules-fw-rule-source-chat-id.png)

##### Source topic

This parameter is available only for the "Topic" type of the source chat. It is used to set the topic of the source chat. The topic is used to filter the messages in the source chat. It can be selected from the list of available topics in the source chat.
Please see the [Destination Topic](#destination-topic) section for the example image.

#### Destination Chat Section

The section to configure the destination chat of the rule. The destination chat is the chat where the bot will forward the messages from the source chat.

##### Destination chat type

The type of the destination chat. The destination chat can be a "User", "Bot", "Group", "Channel", or "Topic" of super group or forum.

![Destination chat type configuration](docs/images/fw-rules-fw-rule-destination-chat-type.png)

##### Destination name

The name of the destination chat. In the menu it's represented by chat "Title" or "Username". It can be selected from the list of available chats, filtered by the type of the destination chat.

![Destination chat ID configuration](docs/images/fw-rules-fw-rule-destination-chat-id.png)

##### Destination topic

This parameter is available only for the "Topic" type of the destination chat. It is used to set the topic of the destination chat. The topic is used to filter the messages in the destination chat. It can be selected from the list of available topics in the destination chat.

![Destination chat topic configuration](docs/images/fw-rules-fw-rule-destination-chat-topic.png)

#### Filtering - Keywords groups

The bot can filter messages by keywords. A keyword can be a part of a word, a whole word, or a phrase (and it can contain parts of words).

Keywords are grouped into "Keywords groups". There are no limitations on the number of "Keywords groups".

![Keywords groups configuration](docs/images/fw-rules-fw-rule-keywords-groups.png)

Each "Keywords group" has an "Include All" attribute. If set to `true`, the bot will check for the presence of all keywords with the "Include" attribute set to `true` in the message. If set to `false`, the bot will check for the presence of at least one keyword with the "Include" attribute set to `true`.

![Keywords group configuration](docs/images/fw-rules-fw-rule-kws-groups-keyword-group.png)

Each "Keywords group" has a list of keywords. There are no limitations on the number of keywords in a "Keywords group".

![Keywords list in a group](docs/images/fw-rules-fw-rule-kws-groups-kws-group-keywords.png)

Each keyword has an "Include" attribute, which is a flag indicating whether the keyword should be present in the message.

![Keyword configuration](docs/images/fw-rules-fw-rule-kws-groups-kws-group-keyword.png)

The "Include All" attribute does not affect keywords with the "Include" attribute set to `false`. This means that no keyword with the "Include" attribute set to `false` should be present in the message.

The message is forwarded, if it matches at least one "Keywords group". Additionally:

- A rule without "Keywords groups" doesn't forward any message.
- **To forward all messages** of the source (including media without a caption), add a "Keywords group" without keywords - it matches any message.
- Keywords are matched **case sensitive** by default, as in the earlier versions. Switch off the **Case sensitive** option of the "Keywords group" to ignore the case in this group, i.e. then the keyword `Sale` matches `sale` and `SALE` too.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Author

Petro Voronov <petro.voronov@gmail.com>
