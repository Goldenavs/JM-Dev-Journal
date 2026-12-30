import { useEffect, useState } from 'react';

export const SECTION_IDS = ['hero', 'work', 'about', 'skills', 'experience', 'contact'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useScrollSpy(sectionIds: readonly string[] = SECTION_IDS, offsetPx = 140): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const getElements = (): HTMLElement[] =>
      sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

    const resolveActiveByScroll = () => {
      const elements = getElements();
      if (elements.length === 0) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 24) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let current = elements[0].id;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetPx) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const elements = getElements();
    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined' && elements.length > 0) {
      const visibleMap = new Map<string, IntersectionObserverEntry>();

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibleMap.set(entry.target.id, entry);
          }

          const intersecting = sectionIds
            .map((id) => visibleMap.get(id))
            .filter(
              (entry): entry is IntersectionObserverEntry =>
                entry !== undefined && entry.isIntersecting,
            );

          if (intersecting.length > 0) {
            intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            setActiveId(intersecting[0].target.id);
          } else {
            resolveActiveByScroll();
          }
        },
        {
          rootMargin: `-${offsetPx}px 0px -45% 0px`,
          threshold: [0, 0.1, 0.25],
        },
      );

      for (const el of elements) {
        observer.observe(el);
      }
    }

    resolveActiveByScroll();
    window.addEventListener('scroll', resolveActiveByScroll, { passive: true });
    window.addEventListener('resize', resolveActiveByScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', resolveActiveByScroll);
      window.removeEventListener('resize', resolveActiveByScroll);
    };
  }, [sectionIds, offsetPx]);

  return activeId;
}
