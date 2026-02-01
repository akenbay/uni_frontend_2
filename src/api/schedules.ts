import { apiClient } from "./client";
import type {
  GroupSchedule,
  CreateGroupScheduleDto,
  UpdateGroupScheduleDto,
} from "./types";

export const schedulesApi = {
  getAll: () => apiClient.get<GroupSchedule[]>("/all_class_schedule"),

  getById: (id: number) => apiClient.get<GroupSchedule>(`/schedule/group/${id}`),

  getByGroupName: (groupName: string) =>
    apiClient.get<GroupSchedule>(`/schedule/group/${encodeURIComponent(groupName)}`),

  create: (data: CreateGroupScheduleDto) =>
    apiClient.post<GroupSchedule>("/schedule", data),

  update: (id: number, data: UpdateGroupScheduleDto) =>
    apiClient.patch<GroupSchedule>(`/schedule/${id}`, data),

  delete: (id: number) => apiClient.delete<void>(`/schedule/${id}`),
};
