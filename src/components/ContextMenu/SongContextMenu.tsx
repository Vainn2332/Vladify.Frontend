import { useEffect, useRef, useState, type RefObject } from "react";
import {
  Ban as RejectIcon,
  TrashIcon,
  Plus as AddIcon,
  SquarePen as RenameIcon,
} from "lucide-react";
import type { Song } from "../../api/song/song";
import { SONG_STATUS } from "../../api/song/songStatus";
import { useIsAdmin } from "../../hooks/useIsAdmin";
import { ContextMenuItem } from "./ContextMenuItem";
import { PlaylistSubmenu } from "./PlaylistSubmenu";

export interface MenuPosition {
  top: number;
  left: number;
}

interface SongContextMenuProps {
  song: Song;
  position: MenuPosition;
  triggerRef: RefObject<HTMLButtonElement | null>;
  menuRef?: RefObject<HTMLDivElement | null>;
  onClose?: () => void;
  onDeleteSongFromPlaylist?: (id: string) => void;
  onRenameSong?: (id: string) => void;
  onDeleteSong?: (id: string) => void;
  onRejectSong?: (id: string) => void;
}

export function SongContextMenu({
  song,
  position,
  triggerRef,
  menuRef,
  onClose,
  onDeleteSongFromPlaylist,
  onRenameSong,
  onDeleteSong,
  onRejectSong,
}: SongContextMenuProps) {
  const isAdmin = useIsAdmin();
  const [isPlaylistSubmenuOpen, setIsPlaylistSubmenuOpen] = useState(false);
  const localMenuRef = useRef<HTMLDivElement>(null);
  const resolvedMenuRef = menuRef ?? localMenuRef;

  const close = () => {
    onClose?.();
    setIsPlaylistSubmenuOpen(false);
  };

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      const isInsideMenu = resolvedMenuRef.current?.contains(target);
      const isTrigger = triggerRef.current?.contains(target);

      if (!isInsideMenu && !isTrigger) onClose?.();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [onClose, triggerRef, resolvedMenuRef]);

  return (
    <div
      ref={resolvedMenuRef}
      className="sm:text-medium shadow-card fixed z-60 -translate-x-full -translate-y-3/4 rounded-xl border border-white bg-gray-100 p-2 text-xs"
      style={{ top: position.top, left: position.left }}
      onMouseLeave={() => setIsPlaylistSubmenuOpen(false)}
    >
      <div className="flex flex-col rounded-md sm:min-w-50">
        {song.status === SONG_STATUS.Approved && (
          <div className="relative">
            <ContextMenuItem
              text="Add to playlist"
              icon={AddIcon}
              onClick={() => setIsPlaylistSubmenuOpen(true)}
              onMouseEnter={() => setIsPlaylistSubmenuOpen(true)}
            />
            {isPlaylistSubmenuOpen && (
              <PlaylistSubmenu song={song} onClose={close} />
            )}
          </div>
        )}

        {onDeleteSongFromPlaylist && (
          <ContextMenuItem
            text="Delete from playlist"
            icon={TrashIcon}
            onMouseEnter={() => setIsPlaylistSubmenuOpen(false)}
            onClick={() => {
              onDeleteSongFromPlaylist(song.id);
              close();
            }}
          />
        )}

        {onRenameSong && song.isAuthor && (
          <ContextMenuItem
            text="Rename"
            icon={RenameIcon}
            onMouseEnter={() => setIsPlaylistSubmenuOpen(false)}
            onClick={() => {
              onRenameSong(song.id);
              close();
            }}
          />
        )}

        {onDeleteSong && song.isAuthor && (
          <ContextMenuItem
            text="Delete song"
            icon={TrashIcon}
            onMouseEnter={() => setIsPlaylistSubmenuOpen(false)}
            onClick={() => {
              onDeleteSong(song.id);
              close();
            }}
          />
        )}

        {isAdmin && onRejectSong && song.status !== SONG_STATUS.Rejected && (
          <ContextMenuItem
            text="Reject"
            icon={RejectIcon}
            onMouseEnter={() => setIsPlaylistSubmenuOpen(false)}
            onClick={() => {
              onRejectSong(song.id);
              close();
            }}
          />
        )}
      </div>
    </div>
  );
}
