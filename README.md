# Text Highlighter Chrome Extension

A Chrome extension that allows users to highlight text on any webpage and save highlights locally with optional AI-powered summaries.

## Features

- **Text Selection**: Select any text on any webpage to save as a highlight
- **Save Popup**: A clean popup appears near your selection asking "Save Highlight?"
- **Local Storage**: All highlights are saved locally in your browser
- **Search & Filter**: Search through your saved highlights by text, title, or URL
- **Delete Highlights**: Remove individual highlights or clear all at once
- **AI Summaries**: Get quick AI summaries of your highlights using OpenAI API (optional)
- **Modern UI**: Clean, responsive design with smooth animations

## Installation

### Method 1: Load as Unpacked Extension (Recommended for Development)

1. Download or clone this repository to your local machine
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the folder containing the extension files
5. The extension should now appear in your extensions list and toolbar

### Method 2: Install from Chrome Web Store (When Available)

1. Visit the Chrome Web Store (link will be provided when published)
2. Click "Add to Chrome"
3. Confirm the installation

## Usage

### Saving Highlights

1. Navigate to any webpage
2. Select any text by clicking and dragging
3. A popup will appear near your selection asking "Save Highlight?"
4. Click "Save" to store the highlight or "Cancel" to dismiss
5. The popup will auto-hide after 5 seconds

### Managing Highlights

1. Click the extension icon in your Chrome toolbar
2. View all your saved highlights in a scrollable list
3. Use the search bar to filter highlights by text, title, or URL
4. Click the delete button (🗑️) next to any highlight to remove it
5. Click "Clear All" to remove all highlights

### AI Summaries (Optional)

1. Enter your OpenAI API key in the settings section at the bottom of the popup
2. Click "Save" to store your API key
3. Click the summarize button (📝) next to any highlight
4. Wait for the AI-generated summary to appear

**Note**: You'll need an OpenAI API key to use the summary feature. Get one at [OpenAI's website](https://platform.openai.com/api-keys).

## File Structure

```
text-highlighter/
├── manifest.json          # Extension configuration
├── content.js            # Content script for webpage interaction
├── content.css           # Styles for the save popup
├── popup.html            # Extension popup interface
├── popup.css             # Styles for the popup
├── popup.js              # Popup functionality
├── background.js         # Background service worker
├── icon.png              # Extension icon
└── README.md             # This file
```

## Technical Details

### Permissions

- `storage`: For saving highlights locally
- `activeTab`: For accessing the current tab
- `scripting`: For injecting content scripts
- `https://api.openai.com/*`: For AI summary functionality

### Storage

Highlights are stored locally using Chrome's storage API with the following structure:

```javascript
{
  id: "unique_timestamp",
  text: "selected text",
  url: "page URL",
  title: "page title",
  timestamp: "ISO date string",
  pageText: "context around selection",
  summary: "AI-generated summary (optional)"
}
```

### Browser Compatibility

- Chrome 88+ (Manifest V3)
- Edge 88+ (Chromium-based)
- Other Chromium-based browsers

## Development

### Making Changes

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test your changes

### Debugging

- Use Chrome DevTools to debug the popup (right-click extension icon → Inspect)
- Check the console for any errors
- Use the Extensions page to view background script logs

## Privacy

- All highlights are stored locally in your browser
- No data is sent to external servers (except OpenAI API for summaries)
- Your OpenAI API key is stored locally and only used for summary requests
- The extension doesn't collect any personal information

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have feature requests, please open an issue on the GitHub repository.

## Changelog

### Version 1.0
- Initial release
- Text selection and highlighting
- Local storage for highlights
- Search and filter functionality
- Delete individual and all highlights
- OpenAI API integration for summaries
- Modern, responsive UI
