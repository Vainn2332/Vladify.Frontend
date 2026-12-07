import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import type { PaginationParams } from "../dtos/paginationParams";
import { playlistRequests } from "./playlistRequests";
import { playlistKeys } from "./playlistKeys";

export const playlistQueries = {
  page: (params: PaginationParams) =>
    queryOptions({
      queryKey: playlistKeys.page(params),
      queryFn: ({ signal }) => playlistRequests.getAll(params, signal),
    }),

  songsInfinite: (playlistId: string, pageSize: number) =>
    infiniteQueryOptions({
      queryKey: playlistKeys.songsInfinite(playlistId, pageSize),
      queryFn: ({ pageParam, signal }) =>
        playlistRequests.getSongs(
          playlistId,
          { pageNumber: pageParam, pageSize },
          signal,
        ),
      initialPageParam: 1,
      getNextPageParam: (lastPage, _allPages, lastPageParam) =>
        lastPage.hasNextPage ? lastPageParam + 1 : undefined,
    }),

  detail: (playlistId: string) =>
    queryOptions({
      queryKey: playlistKeys.detail(playlistId),
      queryFn: ({ signal }) => playlistRequests.getById(playlistId, signal),
    }),
};
