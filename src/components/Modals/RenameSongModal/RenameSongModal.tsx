import { useState } from "react";
import type { Song, UpdateSongDto } from "../../../api/song/song";
import { TextField } from "../Fields/TextField";
import { Modal } from "../Modal";

interface RenameSongModalProps {
  song: Song;
  onClose: () => void;
  onConfirm: (dto: UpdateSongDto) => void;
}

export function RenameSongModal({
  song,
  onClose,
  onConfirm,
}: RenameSongModalProps) {
  const [title, setTitle] = useState(song.title);
  const [album, setAlbum] = useState(song.album);

  const trimmedTitle = title.trim();
  const trimmedAlbum = album.trim();
  const isInvalid =
    !trimmedTitle ||
    !trimmedAlbum ||
    (trimmedTitle === song.title && trimmedAlbum === song.album);

  const handleConfirm = () => {
    if (isInvalid) return;

    onConfirm({ id: song.id, title: trimmedTitle, album: trimmedAlbum });
    onClose();
  };

  return (
    <Modal onClose={onClose} title="Rename song">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleConfirm();
        }}
      >
        <TextField
          title="Name"
          placeholder="Song name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <TextField
          title="Album"
          placeholder="Album name"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
        />

        <div className="flex items-center justify-center gap-10 pt-2">
          <button
            type="submit"
            disabled={isInvalid}
            className="cursor-pointer rounded-2xl bg-cyan-500 px-4 text-white shadow-md transition-colors hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Confirm
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-2xl bg-black/10 px-4 shadow-md transition-colors hover:bg-black/20"
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
