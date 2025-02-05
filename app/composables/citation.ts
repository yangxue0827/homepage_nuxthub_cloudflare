interface FetchResult<T> {
  allData: Ref<T[]>;
  allStatus: Ref<string[]>;
  isLoading: Ref<boolean>;
  refresh: () => Promise<void>;
}

const generateScholarIds = (allitems) => {
  const unionSet = new Set<string>();
  for (const item of allitems) {
    if (item.meta.ggid != null) {
      unionSet.add(item.meta.ggid);
    }
  }

  return [...Array.from(unionSet).sort()];
};

export function transformID(navArray) {
  // route 里可以拿到当前地址，比如 route.path
  return navArray.map((item) => {
    // 1) 将 title → label，href → to
    // 2) 如果有链接规则，可在此编写。这里示例简单处理
    const gid = item.gid;
    const num = item.num_citations;

    // 返回符合目标格式的对象
    return {
      gid,
      num,
    };
  });
}

/**
 * 批量并行请求数据的 Composable
 *
 * @param apiUrl - API 请求地址
 * @param paramList - 参数列表，支持响应式
 * @returns {FetchResult<T>} - 包含数据、状态、错误信息等
 */
export function useBatchFetch<T>(
  apiUrl: string,
  paramList: Ref<string[]>
): FetchResult<T> {
  const allData = ref<T[]>([]);
  const allStatus = ref<string[]>([]);
  const isLoading = ref<boolean>(false);

  const fetchAllData = async (): Promise<void> => {
    isLoading.value = true;
    try {
      const requests = paramList.value.map((param) =>
        useFetch<T>(apiUrl, {
          query: { type: "paper", ggid: param },
        })
      );

      const results = await Promise.all(requests);
      //temp = results.map((result) => result.data.value as T);
      //allData.value = Object(temp['gid'] = temp['num_citations'])
      allData.value = results.map((result) => result.data.value as T);
      allStatus.value = results.map((result) => result.status.value);
    } catch (error) {
      console.error("Batch fetch failed:", error);
    } finally {
      isLoading.value = false;
    }
  };

  // 监听 paramList 变化自动刷新数据
  watch(paramList, fetchAllData, { deep: true, immediate: true });

  return {
    allData,
    allStatus,
    isLoading,
    refresh: fetchAllData,
  };
}


export default generateScholarIds;
