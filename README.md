# Chess Focus Alert

A lightweight Chrome extension (Manifest V3) for Chess.com that displays a customizable on-screen focus reminder banner when you are matched with an opponent from any of your selected countries.

## Features

- **Multi-country selection**: Choose one or more countries from the full ISO 3166-1 alpha-2 list (plus Chess.com-specific codes such as `XE`, `XS`, `XW`, and `XX`) using a searchable checkbox list.
- **Custom alert message**: Personalize the banner text with `{opponent}` and `{country}` placeholders.
- **Synced settings**: Preferences are saved via `chrome.storage.sync` so they persist across Chrome sessions.
- **Non-intrusive banner**: Displays a dismissible top-center notification for 8 seconds without blocking the board.

## Installation (Local / Developer Mode)

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select this project folder.
4. Pin **Chess Focus Alert** to your toolbar and click its icon to configure your countries and message.

## Usage

1. Click the **Chess Focus Alert** extension icon.
2. Search for and check the countries you want alerts for.
3. Customize the alert message (supports `{opponent}` and `{country}`), e.g.:
   ```text
   Matched with {opponent} ({country}) — stay focused on the clock!
   ```
4. Click **Save settings**.
5. Play a game on `https://www.chess.com`—when matched with an opponent whose Chess.com profile country is in your list, the focus banner appears at the top of the page.

## Permissions & Privacy

- `storage`: Stores your selected country codes, custom message, and enabled toggle in Chrome storage.
- `https://www.chess.com/*`: Detects the opponent's username on Chess.com game pages and renders the banner.
- `https://api.chess.com/*`: Queries Chess.com's public player API (`https://api.chess.com/pub/player/{username}`) to retrieve the opponent's country code.

No personal data is collected, tracked, or sent to any third-party servers.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
