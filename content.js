/**
 * This function finds all links on the page and modifies any Moodle
 * 'forcedownload' links to open in the browser instead.
 */
function fixMoodlePdfLinks() {
  const links = document.querySelectorAll("a");
  links.forEach((link) => {
    const href = link.href;

    // Check if the link's URL contains the 'forcedownload=1' parameter
    if (href && href.includes("forcedownload=1")) {
      try {
        let url = new URL(href);

        if (url.searchParams.has("forcedownload")) {
          // Remove the 'forcedownload' parameter
          url.searchParams.delete("forcedownload");

          // Update the link's href attribute with the new, clean URL
          link.href = url.toString();

          // Force the link to open in a new tab for a better
          // PDF viewing experience.
          link.target = "_blank";
        }
      } catch (e) {
        console.warn("Moodle PDF Viewer: Could not parse URL", href, e);
      }
    }
  });
}

// Run the function once the page is idle
fixMoodlePdfLinks();

// Handle dynamically loaded content
// Moodle often loads content (like course sections) after the page
// has initially loaded. A MutationObserver will watch for changes
// to the page and re-run our link-fixing function.

// Create an observer instance linked to a callback function
const observer = new MutationObserver((mutationsList, observer) => {
  // We only care if nodes were added
  let needsRun = false;
  for (const mutation of mutationsList) {
    if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
      needsRun = true;
      break;
    }
  }

  if (needsRun) {
    // Re-run the function to fix any new links
    fixMoodlePdfLinks();
  }
});

// Start observing the document body for added child elements and
// any changes in their subtrees
observer.observe(document.body, { childList: true, subtree: true });
