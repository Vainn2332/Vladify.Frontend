import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft as LeftArrow,
  ChevronRight as RightArrow,
} from "lucide-react";
import { Card } from "../../Card/Card";
import "./CardSection.css";
import { IconButton } from "../../Buttons/IconButton";

export interface CardSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  fallbackImageUrl?: string;
}

interface CardSectionProps {
  title: string;
  action?: React.ReactNode;
  items: CardSectionItem[];
  linkTemplate?: (item: CardSectionItem) => string;
  onItemClick?: (item: CardSectionItem) => void;
  placeholder?: React.ReactNode;
}

const SCROLL_DIRECTION = {
  right: 1,
  left: -1,
} as const;

const LEFT_PADDING_PX = 4;

export function CardSection({
  title,
  items,
  linkTemplate,
  onItemClick,
  action,
  placeholder,
}: CardSectionProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const itemCount = items.length;

  const updateScrollState = useCallback(() => {
    const section = itemsRef.current;
    if (!section) return;

    const delta = section.scrollLeft + section.clientWidth;
    const rightScrollCorner = section.scrollWidth - 1;

    setCanScrollLeft(section.scrollLeft > LEFT_PADDING_PX);
    setCanScrollRight(delta < rightScrollCorner);
  }, []);

  useEffect(() => {
    const section = itemsRef.current;
    if (!section) return;

    updateScrollState();

    section.addEventListener("scroll", updateScrollState, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(section);

    return () => {
      section.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [itemCount, updateScrollState]);

  const scrollByPage = (direction: "right" | "left") => {
    const section = itemsRef.current;
    if (!section) return;

    section.scrollBy({
      left: SCROLL_DIRECTION[direction] * section.clientWidth * 0.9,
      behavior: "smooth",
    });
  };

  const isEmpty = itemCount === 0;

  if (isEmpty && placeholder === undefined) return null;

  return (
    <section>
      <div className="flex items-center gap-2">
        <p className="card-section__title">{title}</p>
        <span className="card-section__action text-gray-400">{action}</span>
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
                fallbackImageUrl={item.fallbackImageUrl}
                linkUrl={linkTemplate?.(item)}
                onClick={onItemClick ? () => onItemClick(item) : undefined}
              />
            ))}
          </div>

          {canScrollLeft && (
            <IconButton
              icon={LeftArrow}
              onClick={() => scrollByPage("left")}
              className="shadow-card absolute top-1/2 left-1 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 transition hover:bg-white md:flex"
            />
          )}

          {canScrollRight && (
            <IconButton
              icon={RightArrow}
              onClick={() => scrollByPage("right")}
              className="shadow-card absolute top-1/2 right-1 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 transition hover:bg-white md:flex"
            ></IconButton>
          )}
        </div>
      )}
    </section>
  );
}
