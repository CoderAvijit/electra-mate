import { useEffect } from 'react';
import business from './business';

// Gives each page its own browser title and search description.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | ${business.name}`;
    const tag = document.querySelector('meta[name="description"]');
    if (tag && description) tag.setAttribute('content', description);
  }, [title, description]);
}
