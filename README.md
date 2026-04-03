
# LionPATH Course Highlighter 🦁

A custom chrome extension made to help you schedule classes. 

Instead of manually scrolling through dozens of pages and cross-referencing a spreadsheet, this extension automatically scans the LionPATH College Scheduler and visually highlights your desired courses in bright green.

## How to Install (Developer Mode)
Since this is a personal script, it is loaded directly from your local machine rather than the Chrome Web Store.

1. Download or clone this repository to a folder on your computer.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. In the top right corner, toggle **Developer mode** to ON.
4. In the top left corner, click **Load unpacked**.
5. Select the folder containing your extension files.
6. The extension is now installed and active!

## 🛠️ How to Use & Update Your Courses
The extension looks for the unique 5-digit Course Section IDs (e.g., `16810`). You will need to update this list each semester based on the classes you want to take.

1. Open the `content.js` file in any text editor or IDE.
2. Locate the `myCourseIds` array at the top of the file:
```javascript
const myCourseIds = [
    '18291', '16810', '16811', '16818', '16820', '16823'
    // Add your target IDs here!
];
```
3. Paste your new list of 5-digit IDs into the array. Make sure each ID is wrapped in quotes and separated by a comma.
4. Save the file.
5. Go back to `chrome://extensions/` and click the **Refresh** icon (circular arrow) on the LionPATH Course Highlighter card to load your new list.
6. Open LionPATH and start building your schedule!
