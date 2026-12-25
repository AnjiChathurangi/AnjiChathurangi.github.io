import { useEffect } from 'react'

export const DEFAULT_TITLE = 'Anjana Kuruppuarachchi | Data Science & AI Portfolio'
export const DEFAULT_DESCRIPTION =
  "Explore Anjana Kuruppuarachchi's portfolio in data science, machine learning, artificial intelligence, business intelligence and data engineering, including technical projects, research and professional experience."

/**
 * Updates `document.title` and the page meta description for client-side routes.
 * Note: Under HashRouter, social crawlers and static indexers still read `index.html`.
 *
 * @param {{ title?: string, description?: string }} [options]
 */
export function useDocumentMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
} = {}) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description || DEFAULT_DESCRIPTION)
    }
  }, [title, description])
}
