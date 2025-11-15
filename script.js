const mdInput = document.getElementById("markdown");
const preview = document.getElementById("preview");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

// Convert Markdown to HTML
function convertMarkdown(md) {
  // Escape HTML
  md = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Headings
  md = md.replace(/^###### (.*$)/gim, "<h6>$1</h6>");
  md = md.replace(/^##### (.*$)/gim, "<h5>$1</h5>");
  md = md.replace(/^#### (.*$)/gim, "<h4>$1</h4>");
  md = md.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  md = md.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  md = md.replace(/^# (.*$)/gim, "<h1>$1</h1>");

  // Bold & Italic
  md = md.replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>");
  md = md.replace(/\*(.*?)\*/gim, "<i>$1</i>");

  // Code blocks
  md = md.replace(/```([\s\S]*?)```/gim, "<pre><code>$1</code></pre>");
  // Inline code
  md = md.replace(/`([^`]+)`/gim, "<code>$1</code>");

  // Blockquotes
  md = md.replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>");

  // Lists
  md = md.replace(/^\s*-\s+(.*)/gim, "<ul><li>$1</li></ul>");
  md = md.replace(/^\s*\d+\.\s+(.*)/gim, "<ol><li>$1</li></ol>");

  // Links
  md = md.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank">$1</a>');

  // Images
  md = md.replace(/!\[([^\]]*)\]\(([^)]+)\)/gim, '<img src="$2" alt="$1">');

  // Paragraphs and line breaks
  md = md.replace(/\n$/gim, "<br />");

  return md.trim();
}

// Update preview live
function updatePreview() {
  const html = convertMarkdown(mdInput.value);
  preview.innerHTML = html;
}

// Copy HTML
copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(preview.innerHTML);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy HTML"), 1200);
});

// Download HTML file
downloadBtn.addEventListener("click", () => {
  const blob = new Blob([preview.innerHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "converted.html";
  a.click();
  URL.revokeObjectURL(url);
});

// Live preview while typing
mdInput.addEventListener("input", updatePreview);

// Initial render
updatePreview();
