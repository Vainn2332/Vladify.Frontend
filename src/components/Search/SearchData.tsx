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
import { Link } from "react-router-dom";

interface SearchDataProps {
  id: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  title: string;
  subtitle?: string;
  description?: string;
  onClick?: () => void;
  linkUrl?: string;
  isMenuOpen?: boolean;
  onToggleMenu?: (id: string) => void;
  onCloseMenu?: () => void;
  onCloseSearch?: () => void;
  song?: Song;
  contextMenuRef?: RefObject<HTMLDivElement | null>;
}

interface SearchWrapperProps {
  link?: string;
  children: React.ReactNode;
  onClick?: () => void;
  onCloseMenu?: () => void;
  onCloseSearch?: () => void;
}

function SearchWrapper({
  link,
  children,
  onClick,
  onCloseMenu,
  onCloseSearch,
}: SearchWrapperProps) {
  const wrapperClassName =
    "flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left";

  return link ? (
    <Link
      to={link}
      className={wrapperClassName}
      onClick={() => {
        onCloseMenu?.();
        onCloseSearch?.();
      }}
    >
      {children}
    </Link>
  ) : (
    <button
      className={wrapperClassName}
      onClick={() => {
        onCloseMenu?.();
        onCloseSearch?.();
        onClick?.();
      }}
    >
      {children}
    </button>
  );
}

export function SearchData({
  id,
  imageUrl,
  fallbackImageUrl,
  title,
  subtitle,
  description,
  onClick,
  linkUrl,
  isMenuOpen = false,
  onToggleMenu,
  onCloseMenu,
  onCloseSearch,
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
        <SearchWrapper
          link={linkUrl}
          onClick={onClick}
          onCloseMenu={onCloseMenu}
          onCloseSearch={onCloseSearch}
        >
          <CoverImage
            alt="song image"
            url={imageUrl}
            fallbackUrl={fallbackImageUrl}
            size="xs"
          />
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
        </SearchWrapper>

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
