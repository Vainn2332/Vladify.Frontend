import type { PaginationParams } from "../dtos/paginationParams";

const PLAYLISTS_QUERY_KEY: string = "playlists";

export const playlistKeys = {
  all: () => [PLAYLISTS_QUERY_KEY] as const,
  list: () => [...playlistKeys.all(), "list"] as const,
  page: (params: PaginationParams) => [...playlistKeys.list(), params] as const,
  details: () => [...playlistKeys.all(), "detail"] as const,
  detail: (id: string) => [...playlistKeys.details(), id] as const,
  songs: (playlistId: string) =>
    [...playlistKeys.detail(playlistId), "songs"] as const,
  songsInfinite: (playlistId: string, pageSize: number) =>
    [...playlistKeys.songs(playlistId), "infinite", pageSize] as const,
};
