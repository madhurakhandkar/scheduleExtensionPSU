// 1. Paste your list of 5-digit Course IDs here
const myCourseIds = [
    "18291", "16811", "16818", "16820", "16823", "16826", "16826", "16837",
    "16839", "16842", "17748", "17749", "16843", "16848", "16850", "16851", "16852", "16856", "16864",
    "17750", "16866", "16866", "16868", "18054", "18056", "18057", "16875", "16876", "16877", "16886",
    "16878", "16882", "16883", "16885", "16880", "16862", "16894", "16895", "16897", "16898", "16899",
    "16900", "16902", "16903", "16884", "18133", "18134", "18135", "18136", "18137", "18138", "19350", "19351"
    // Add the rest of your IDs here, wrapped in quotes and separated by commas
];

// 2. The highlighting function
function scanAndHighlight() {
    myCourseIds.forEach(courseId => {
        // Look for the button with the ID
        const targetElements = document.querySelectorAll(`[aria-controls*="${courseId}"]`);
        
        targetElements.forEach(target => {
            // Go up two levels to grab the whole row container
            const parentContainer = target.parentElement.parentElement;
            
            // Only apply styles if we haven't already highlighted this specific row
            if (parentContainer && parentContainer.style.backgroundColor !== 'rgb(204, 255, 204)') {
                parentContainer.style.backgroundColor = '#ccffcc';
                parentContainer.style.border = '4px solid #00ff00';
                console.log(`✅ Highlighted Course ID: ${courseId}`);
            }
        });
    });
}

// 3. Run a quick initial scan after the page loads
setTimeout(scanAndHighlight, 2000);

// 4. The Magic: Watch the website for changes (like clicking Page 2)
const observer = new MutationObserver((mutations) => {
    // Whenever the website's HTML changes, run the scanner again instantly
    scanAndHighlight();
});

// Start watching the entire webpage body for any updates
observer.observe(document.body, { childList: true, subtree: true });