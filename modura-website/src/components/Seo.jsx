import { useEffect } from 'react';

const SITE = 'Modura Consultancy and Advocacy Limited';

// Sets the page title and meta description for each route.
export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    if (description) meta.content = description;
  }, [title, description]);

  return null;
}
