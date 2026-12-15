export function createMessageContent(text) {
  const fragment = document.createDocumentFragment();

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  parts.forEach((part) => {
    if (urlRegex.test(part)) {
      const link = document.createElement("a");
      link.href = part;
      link.textContent = part;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      fragment.append(link);
    } else {
      fragment.append(document.createTextNode(part));
    }
  });

  return fragment;
}
