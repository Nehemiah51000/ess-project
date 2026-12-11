/** Message component: splits text into words for the staggered reveal. */

/**
 * @param {HTMLElement} container the heading element
 * @param {{ text: string, emphasis: string[] }} message
 */
export function renderMessage(container, { text, emphasis }) {
  const words = text.split(" ");

  container.setAttribute("aria-label", text); // screen readers read the sentence once

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "message__word";
    if (emphasis.includes(word)) span.classList.add("message__word--emphasis");
    span.textContent = word;
    span.style.setProperty("--i", index); // drives the CSS stagger
    container.append(span, " ");
  });

  // Lets CSS time the heart and hint to start after the last word.
  document.documentElement.style.setProperty("--word-count", words.length);
}
