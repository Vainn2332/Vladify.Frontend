import { apiClient as api } from "../apiClient";
import type { AddSongDto, Song, UpdateSongDto } from "./song";
import type { PaginationParams } from "../dtos/paginationParams";
import type { PagedResult } from "../dtos/pagedResult";

export interface SongRequests {
  add(dto: AddSongDto): Promise<Song>;
  getAll(
    params: PaginationParams,
    signal?: AbortSignal,
  ): Promise<PagedResult<Song>>;
  getSongsOfAuthor: (
    authorId: string,
    params: PaginationParams,
    signal?: AbortSignal,
  ) => Promise<PagedResult<Song>>;
  getMySongs: (
    params: PaginationParams,
    signal?: AbortSignal,
  ) => Promise<PagedResult<Song>>;
  getById(id: string, signal?: AbortSignal): Promise<Song>;
  update(dto: UpdateSongDto): Promise<Song>;
  reject(songId: string): Promise<Song>;
  delete(id: string): Promise<void>;
}

const defaultRoute = "/songs";

export const songRequests: SongRequests = {
  add: (dto) => {
    const formData = new FormData();
    formData.append("title", dto.title);
    formData.append("album", dto.album);
    formData.append("audio", dto.audioFile);
    formData.append("cover", dto.coverImage);

    return api.post<Song>(defaultRoute, formData).then((r) => r.data);
  },

  getAll: (params, signal) =>
    api
      .get<PagedResult<Song>>(defaultRoute, { params, signal })
      .then((r) => r.data),

  getSongsOfAuthor: (authorId, params, signal) =>
    api
      .get<PagedResult<Song>>(`${defaultRoute}/author/${authorId}`, {
        params,
        signal,
      })
      .then((r) => r.data),

  getMySongs: (params, signal) =>
    api
      .get<PagedResult<Song>>(`${defaultRoute}/my`, { params, signal })
      .then((r) => r.data),

  getById: (id, signal) =>
    api.get<Song>(`${defaultRoute}/${id}`, { signal }).then((r) => r.data),

  update: (dto) => {
    const { id, ...body } = dto;
    return api.put<Song>(`${defaultRoute}/${id}`, body).then((r) => r.data);
  },

  reject: (songId) =>
    api.patch<Song>(`${defaultRoute}/${songId}/reject`).then((r) => r.data),

  delete: (id) => api.delete<void>(`${defaultRoute}/${id}`).then(() => {}),
};
