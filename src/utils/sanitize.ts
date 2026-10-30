import DOMPurify from "dompurify";

// Strips HTML and script from user input before it is stored or shown back.
// Call from event handlers only, since DOMPurify needs a browser DOM.
export function sanitizeText(value: string | undefined): string {
  return DOMPurify.sanitize(value ?? "", { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim();
}
