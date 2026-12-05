import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "../../Card/Card";
import "./CardSection.css";

export interface CardSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
}

interface CardSectionProps {
  title: string;
  action?: React.ReactNode;
  items: CardSectionItem[];
  linkTemplate: (item: CardSectionItem) => string;
  placeholder?: React.ReactNode;
}

export function CardSection({
  title,
  items,
  linkTemplate,
  action,
  placeholder,
}: CardSectionProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const itemCount = items.length;

  const updateScrollState = useCallback(() => {
    const el = itemsRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = itemsRef.current;
    if (!el) return;

    updateScrollState();

    el.addEventListener("scroll", updateScrollState, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [itemCount, updateScrollState]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = itemsRef.current;
    if (!el) return;

    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const isEmpty = items.length === 0;

  if (isEmpty && placeholder === undefined) return null;

  return (
    <section>
      <div className="flex items-center gap-2">
        <p className="card-section__title">{title}</p>
        <span className="card-section__action">{action}</span>
      </div>
      {isEmpty ? (
        placeholder
      ) : (
        <div className="relative">
          <div ref={itemsRef} className="card-section__items">
            {items.map((item) => (
              <Card
                key={item.id}
                title={item.title}
                subtitle={item.subtitle}
                imageUrl={item.imageUrl}
                linkUrl={linkTemplate(item)}
              />
            ))}
          </div>

          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              aria-label="Прокрутить влево"
              className="absolute top-1/2 left-1 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-primary shadow-card transition hover:bg-white md:flex"
            >
              <ChevronLeft className="size-5" />
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              aria-label="Прокрутить вправо"
              className="absolute top-1/2 right-1 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-primary shadow-card transition hover:bg-white md:flex"
            >
              <ChevronRight className="size-5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
