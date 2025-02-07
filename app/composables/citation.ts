export const generateScholarIds = (allitems) => {
  const unionSet = new Set<string>();
  for (const item of allitems) {
    if (item.meta.ggid != null) {
      unionSet.add(item.meta.ggid);
    }
  }
  return [...Array.from(unionSet).sort()];
};
export function transformID(navArray) {
  return navArray.map((item) => {
    const gid = item.gid;
    const num = item.num_citations;
    return {
      gid,
      num,
    };
  });
}
export const BatchFetch = (apiUrl: string, paramList: Ref<string[]>) => {
  const allData = ref([]);
  const allStatus = ref<string[]>([]);
  const isLoading = ref<boolean>(false);
  const fetchAllData = async (): Promise<void> => {
    isLoading.value = true;
    try {
      const requests = paramList.value.map((param) =>
        useFetch(apiUrl, {
          query: { type: "paper", ggid: param },
        })
      );
      const results = await Promise.all(requests);
      allData.value = results.map((result) => result.data.value);
      allStatus.value = results.map((result) => result.status.value);
    } catch (error) {
      console.error("Batch fetch failed:", error);
    } finally {
      isLoading.value = false;
    }
  };
  watch(paramList, fetchAllData, { deep: true, immediate: true });
  return {
    allData,
    allStatus,
    isLoading,
    refresh: fetchAllData,
  };
};
