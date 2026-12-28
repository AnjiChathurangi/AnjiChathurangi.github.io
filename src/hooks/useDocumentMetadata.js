import { useEffect } from 'react'

export const DEFAULT_TITLE = "Anjana Chathurangi Kuruppuarachchi | Personal Portfolio"
export const DEFAULT_DESCRIPTION = "Anjana Chathurangi Kuruppuarachchi, a Data Science graduate in Sri Lanka. Explore projects in data analytics, AI, machine learning, business intelligence and data engineering."

export function useDocumentMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
} = {}) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE

    const metaDescription =
      document.querySelector('meta[name="description"]')

    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        description || DEFAULT_DESCRIPTION,
      )
    }
  }, [title, description])
}
