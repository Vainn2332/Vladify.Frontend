import { useRef, useState, type MouseEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { EllipsisVertical } from "lucide-react";
import { CoverImage } from "../CoverImage/CoverImage";
import { IconButton } from "../Buttons/IconButton";
import type { Song } from "../../api/song/song";
import {
  SongContextMenu,
  type MenuPosition,
} from "../ContextMenu/SongContextMenu";

interface SearchDataProps {
  id: string;
  imageUrl: string;
  title: string;
  subtitle?: string;
  description?: string;
  onClick: (id: string) => void;
  isMenuOpen?: boolean;
  onToggleMenu?: (id: string) => void;
  onCloseMenu?: () => void;
  song?: Song;
  contextMenuRef?: RefObject<HTMLDivElement | null>;
}

export function SearchData({
  id,
  imageUrl,
  title,
  subtitle,
  description,
  onClick,
  isMenuOpen = false,
  onToggleMenu,
  onCloseMenu,
  song,
  contextMenuRef,
}: SearchDataProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);

  const handleToggleMenu = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (!isMenuOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({ top: rect.top + rect.height / 2, left: rect.left - 4 });
    }

    onToggleMenu?.(id);
  };

  return (
    <>
      <div className="hover:bg-primary/10 flex cursor-pointer items-center gap-2 rounded-lg p-2 transition-colors duration-150">
        <button
          type="button"
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
          onClick={() => {
            onCloseMenu?.();
            onClick(id);
          }}
        >
          <CoverImage alt="song image" url={imageUrl} size="xs" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-bold">{title}</span>
            {subtitle && (
              <span className="truncate text-xs text-gray-500">{subtitle}</span>
            )}
          </span>
          {description && (
            <span className="shrink-0 text-xs text-gray-500 sm:p-2 sm:text-sm">
              {description}
            </span>
          )}
        </button>

        {onToggleMenu && (
          <IconButton
            ref={buttonRef}
            icon={EllipsisVertical}
            size="sm"
            className="p-1 focus:outline-none"
            aria-label="Song actions"
            onClick={handleToggleMenu}
          />
        )}
      </div>

      {isMenuOpen &&
        menuPosition &&
        song &&
        createPortal(
          <SongContextMenu
            song={song}
            position={menuPosition}
            triggerRef={buttonRef}
            menuRef={contextMenuRef} //for 2 listeners(in input & contextMenu)
            onClose={onCloseMenu}
          />,
          document.body,
        )}
    </>
  );
}
