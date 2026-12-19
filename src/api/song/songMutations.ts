import { mutationOptions, type InfiniteData } from "@tanstack/react-query";
import type { AddSongDto, Song, UpdateSongDto } from "./song";
import { songRequests } from "./songRequests";
import { songKeys } from "./songKeys";
import type { PagedResult } from "../dtos/pagedResult";

type SongsCache = PagedResult<Song> | InfiniteData<PagedResult<Song>>;

export const songMutations = {
  create: mutationOptions({
    mutationFn: (dto: AddSongDto) => songRequests.add(dto),
    onSuccess: (_data, _variables, _onMutateResult, { client }) =>
      client.invalidateQueries({ queryKey: songKeys.list() }),
  }),

  update: mutationOptions({
    mutationFn: (dto: UpdateSongDto) => songRequests.update(dto),
    onSuccess: (_data, _variables, _onMutateResult, { client }) =>
      client.invalidateQueries({ queryKey: songKeys.list() }),
  }),

  reject: mutationOptions({
    mutationFn: (id: string) => songRequests.reject(id),
    onSuccess: (_data, _variables, _onMutateResult, { client }) =>
      client.invalidateQueries({ queryKey: songKeys.list() }),
  }),

  delete: mutationOptions({
    mutationFn: (id: string) => songRequests.delete(id),
    onMutate: async (songId, { client }) => {
      await client.cancelQueries({ queryKey: songKeys.list() });

      const previousQueries = client.getQueriesData({
        queryKey: songKeys.list(),
      });

      client.setQueriesData<SongsCache>(
        { queryKey: songKeys.list() },
        (old) => {
          if (!old) return old;

          //if old is InfiniteData
          if ("pages" in old) {
            return {
              ...old,
              pages: old.pages.map((page) => ({
                ...page,
                data: page.data.filter((song) => song.id !== songId),
              })),
            };
          }

          return {
            ...old,
            data: old.data.filter((song) => song.id !== songId),
          };
        },
      );

      return { previousQueries };
    },
    onError: (_error, _variables, onMutateResult, { client }) => {
      if (onMutateResult?.previousQueries) {
        onMutateResult.previousQueries.forEach(([queryKey, data]) => {
          client.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: (_data, _error, _variables, _onMutateResult, { client }) =>
      client.invalidateQueries({ queryKey: songKeys.list() }),
  }),
};
