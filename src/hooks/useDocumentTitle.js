import { useEffect } from "react";

// Cambia el título de la pestaña y restaura el anterior al salir de la página
export function useDocumentTitle(title, description) {
  useEffect(() => {
    const previous = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.content;
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    const oldOgTitle = document.querySelector('meta[property="og:title"]')?.content;
    const oldOgDescription = document.querySelector('meta[property="og:description"]')?.content;
    const oldOgUrl = document.querySelector('meta[property="og:url"]')?.content;
    const oldTwitterTitle = document.querySelector('meta[name="twitter:title"]')?.content;
    const oldTwitterDescription = document.querySelector('meta[name="twitter:description"]')?.content;

    document.title = title;
    const url = `${window.location.origin}${window.location.pathname}`;
    if (descriptionTag && description) descriptionTag.content = description;
    if (canonical) canonical.href = url;
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    if (description) {
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    }

    return () => {
      document.title = previous;
      if (descriptionTag && previousDescription !== undefined) descriptionTag.content = previousDescription;
      if (canonical && previousCanonical) canonical.href = previousCanonical;
      document.querySelector('meta[property="og:title"]')?.setAttribute("content", oldOgTitle ?? "");
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", oldOgDescription ?? "");
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", oldOgUrl ?? "");
      document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", oldTwitterTitle ?? "");
      document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", oldTwitterDescription ?? "");
    };
  }, [title, description]);
}
