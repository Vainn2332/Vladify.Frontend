import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { songKeys } from "./songKeys";
import type { PaginationParams } from "../dtos/paginationParams";
import { songRequests } from "./songRequests";

export const songQueries = {
  mySongs: (params: PaginationParams) =>
    queryOptions({
      queryKey: songKeys.mySongs(params),
      queryFn: ({ signal }) => songRequests.getMySongs(params, signal),
    }),

  mySongsInfinite: (pageSize: number) =>
    infiniteQueryOptions({
      queryKey: songKeys.mySongsInfinite(pageSize),
      queryFn: ({ pageParam, signal }) =>
        songRequests.getMySongs({ pageNumber: pageParam, pageSize }, signal),
      initialPageParam: 1,
      getNextPageParam: (lastPage, _allPages, lastPageParam) =>
        lastPage.hasNextPage ? lastPageParam + 1 : undefined,
    }),

  newSongs: (params: PaginationParams) =>
    queryOptions({
      queryKey: songKeys.newSongs(params),
      queryFn: ({ signal }) => songRequests.getAll(params, signal),
    }),

  newSongsInfinite: (pageSize: number) =>
    infiniteQueryOptions({
      queryKey: songKeys.newSongsInfinite(pageSize),
      queryFn: ({ pageParam, signal }) =>
        songRequests.getAll({ pageNumber: pageParam, pageSize }, signal),
      initialPageParam: 1,
      getNextPageParam: (lastPage, _allPages, lastPageParam) =>
        lastPage.hasNextPage ? lastPageParam + 1 : undefined,
    }),

  userSongs: (params: PaginationParams, authorId: string) =>
    queryOptions({
      queryKey: songKeys.userSongs(authorId, params),
      queryFn: ({ signal }) =>
        songRequests.getSongsOfAuthor(authorId, params, signal),
    }),

  detail: (songId: string) =>
    queryOptions({
      queryKey: songKeys.detail(songId),
      queryFn: ({ signal }) => songRequests.getById(songId, signal),
    }),
};
