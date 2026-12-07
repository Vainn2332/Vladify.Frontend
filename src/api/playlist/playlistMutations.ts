import { mutationOptions, type InfiniteData } from "@tanstack/react-query";
import { playlistRequests } from "./playlistRequests";
import type {
  AddSongToPlaylistDto,
  CreatePlaylistDto,
  DeleteSongFromPlaylistDto,
  Playlist,
  UpdatePlaylistDto,
} from "./playlist";
import type { PagedResult } from "../dtos/pagedResult";
import type { Song } from "../song/song";
import { playlistKeys } from "./playlistKeys";
import { playlistQueries } from "./playlistQueries";

type PlaylistSongsCache = InfiniteData<PagedResult<Song>>;

export const playlistMutations = {
  create: mutationOptions({
    mutationFn: (dto: CreatePlaylistDto) => playlistRequests.add(dto),
    onSuccess: (_data, _variables, _onMutateResult, { client }) =>
      client.invalidateQueries({ queryKey: playlistKeys.list() }),
  }),

  addSongToPlaylist: mutationOptions({
    mutationFn: (dto: AddSongToPlaylistDto) =>
      playlistRequests.addSongToPlaylist(dto),
    onSuccess: (data, { playlistId }, _onMutateResult, { client }) => {
      client.setQueryData(playlistKeys.detail(playlistId), data);

      return client.invalidateQueries({
        queryKey: playlistKeys.songs(playlistId),
      });
    },
  }),

  delete: mutationOptions({
    mutationFn: (id: string) => playlistRequests.delete(id),
    onSuccess: (_data, id, _onMutateResult, { client }) => {
      client.setQueriesData<PagedResult<Playlist>>(
        { queryKey: playlistKeys.list() },
        (old) => old && { ...old, data: old.data.filter((p) => p.id !== id) },
      );

      return client.invalidateQueries({ queryKey: playlistKeys.list() });
    },
  }),

  rename: mutationOptions({
    mutationFn: (dto: UpdatePlaylistDto) => playlistRequests.update(dto),
    onMutate: async ({ id, name }, { client }) => {
      const queryKey = playlistQueries.detail(id).queryKey;
      await client.cancelQueries({ queryKey });

      const previousName = client.getQueryData(queryKey)?.name;
      client.setQueryData(queryKey, (old) => old && { ...old, name });

      return { previousName, queryKey };
    },
    onError: (_error, _variables, onMutateResult, { client }) => {
      const previousName = onMutateResult?.previousName;
      if (previousName) {
        client.setQueryData(
          onMutateResult.queryKey,
          (old) => old && { ...old, name: previousName },
        );
      }
    },
    onSuccess: (data, { id }, _onMutateResult, { client }) => {
      client.setQueryData(
        playlistQueries.detail(id).queryKey,
        (old) => old && { ...old, name: data.name },
      );

      return client.invalidateQueries({ queryKey: playlistKeys.list() });
    },
  }),

  removeSongFromPlaylist: mutationOptions({
    mutationFn: (dto: DeleteSongFromPlaylistDto) =>
      playlistRequests.deleteSongFromPlaylist(dto),

    onMutate: async ({ playlistId, songId }, { client }) => {
      const queryKey = playlistKeys.songs(playlistId);

      await client.cancelQueries({ queryKey });

      const previousData = client.getQueryData<PlaylistSongsCache>(queryKey);

      client.setQueryData<PlaylistSongsCache>(queryKey, (old) => {
        if (!old) return old;

        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            data: page.data.filter((song) => song.id !== songId),
          })),
        };
      });

      return { previousData, queryKey };
    },
    onError: (_error, _variables, onMutateResult, { client }) => {
      if (onMutateResult?.previousData !== undefined) {
        client.setQueryData(
          onMutateResult.queryKey,
          onMutateResult.previousData,
        );
      }
    },
    onSettled: (_data, _error, { playlistId }, _onMutateResult, { client }) =>
      client.invalidateQueries({
        queryKey: playlistKeys.songs(playlistId),
      }),
  }),
};
