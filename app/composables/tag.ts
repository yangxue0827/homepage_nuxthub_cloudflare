export interface PostPage {
  meta: Record<string, any>;
  stem: string;
}

// 定义数据类型，以便更好地在 TypeScript 中使用
export interface TagItem {
  tags: string[];
}

export function groupByYear(posts: PostPage[] | any) {
    const grouped = posts.reduce((acc, post) => {
        const year = post.meta.year;
        if (!acc[year]) {
            acc[year] = [];
        }
        acc[year].push(post);
        return acc;
    }, {} as Record<number, PostPage[]>);

    Object.keys(grouped).forEach(year => {
        grouped[Number(year)].sort((a, b) => b.meta.year - a.meta.year);
    });

    const beforeMerge = Object.entries(grouped).sort(([a], [b]) => Number(b) - Number(a));

    return mergeBeforeYear(beforeMerge, 2019)
}

function mergeBeforeYear(groupedPosts: [string, PostPage[]][], yearThreshold: number = 2019): [string, PostPage[]][] {
    const beforeThreshold: [string, PostPage[]][] = [];
    const afterThreshold: [string, PostPage[]][] = [];

    // First, separate the groups into before and after threshold
    for (const [year, posts] of groupedPosts) {
        if (Number(year) <= yearThreshold) {
            beforeThreshold.push([year, posts]);
        } else {
            afterThreshold.push([year, posts]);
        }
    }

    // Sort the beforeThreshold groups by year in descending order
    beforeThreshold.sort(([a], [b]) => Number(b) - Number(a));

    // Merge the posts from beforeThreshold groups
    const mergedBeforeThreshold: PostPage[] = beforeThreshold.flatMap(([_, posts]) => posts);

    // Combine the results
    return [
        ...afterThreshold,
        [`Before ${yearThreshold}`, mergedBeforeThreshold]
    ];
}


export function groupByTag(posts: PostPage[] | any) {
    const grouped = posts.reduce((acc, post) => {
        post.meta.tags.forEach((tag: string) => {
            if (!acc[tag]) {
                acc[tag] = [];
            }

            acc[tag].push(post);
        });
        if (!acc['ALL']) {
            acc['ALL'] = []
        }
        acc['ALL'].push(post);
        return acc;
    }, {} as Record<string, PostPage[]>);

    Object.keys(grouped).forEach(tag => {
        grouped[tag].sort((a, b) => b.meta.year - a.meta.year);
    });

    return Object.entries(grouped).sort(([a], [b]) => grouped[b].length - grouped[a].length);
}


export function generateTagsArray(alltags: TagItem[]): string[] {
  // 若 alltags 为空数组，则直接返回 ['ALL']
  if (!alltags || alltags.length === 0) {
    return ["ALL"];
  }

  // 使用一个 Set 来收集所有 tag，从而实现去重
  const unionSet = new Set<string>();

  // 将每个 TagItem 的 tags 都加入到 Set 中
  for (const item of alltags) {
    for (const tag of item.tags) {
      unionSet.add(tag);
    }
  }

  // 将 Set 转换为数组并进行升序排序，然后在前面插入 "ALL"
  return ["ALL", ...Array.from(unionSet).sort()];
}
