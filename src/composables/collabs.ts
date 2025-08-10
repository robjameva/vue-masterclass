import { groupedProfilesQuery } from "@/utils/supaQueries";
import type { GroupedCollabs } from "@/types/GroupedCollabs";
import type { Collabs, Projects, TasksWithProject } from "@/utils/supaQueries";

export const useCollabs = () => {
  const groupedCollabs = ref<GroupedCollabs>({})
  const collabs = ref<Collabs>();

  // Fetch collaborators data
  const getProfilesByIds = async (userIds: string[]) => {
    const { data, error } = await groupedProfilesQuery(userIds);

    if (error || !data) return [];

    collabs.value = data;
    return data;
  };

  const getGroupedCollabs = async (items: Projects | TasksWithProject) => {
    const filteredItems = items.filter(item => item.collaborators?.length);

    const promises = filteredItems.map(item => getProfilesByIds(item.collaborators));

    const results = await Promise.all(promises);

    filteredItems.forEach((item, index) => {
      groupedCollabs.value[item.id] = results[index];
    });
  };

  return {
    getProfilesByIds,
    getGroupedCollabs,
    groupedCollabs,
    collabs
  };
};
