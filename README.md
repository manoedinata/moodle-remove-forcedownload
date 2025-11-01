# Moodle PDF In-Browser Viewer

This simple Chrome extension scans pages for Moodle PDF links that force you to download them (using `?forcedownload=1`) and removes that parameter, so you can view the PDF directly in your browser.

## Installation

You need to load this as an "unpacked extension" since it's not on the Chrome Web Store.

1. Clone this repository or download the files and place them in a folder on your computer (e.g., `moodle-pdf-fixer`).

2. Open your Chrome browser, type <chrome://extensions> into the address bar, and press Enter.

3. In the top-right corner of the extensions page, find the "Developer mode" toggle and switch it ON.

4. You will see three new buttons appear. Click the "Load unpacked" button.

5. A file dialog will open. Select the folder you created in Step 1 (e.g., moodle-pdf-fixer) and click "Select Folder".

The extension is now installed and active. You'll see it as a new card on your chrome://extensions page. It will automatically run on any Moodle page you visit and fix those download links.
