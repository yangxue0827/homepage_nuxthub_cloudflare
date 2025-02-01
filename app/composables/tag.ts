// 定义数据类型，以便更好地在 TypeScript 中使用
export interface TagItem {
  tags: string[];
}


// export function generateTagsArray(alltags: TagItem[]): string[] {
//   // 若 alltags 为空数组，则直接返回 ['ALL']
//   if (!alltags || alltags.length === 0) {
//     return ["ALL"];
//   }

//   // 使用一个 Set 来收集所有 tag，从而实现去重
//   const unionSet = new Set<string>();

//   // 将每个 TagItem 的 tags 都加入到 Set 中
//   for (const item of alltags) {
//     for (const tag of item.tags) {
//       unionSet.add(tag);
//     }
//   }

//   // 将 Set 转换为数组并进行升序排序，然后在前面插入 "ALL"
//   return ["ALL", ...Array.from(unionSet).sort()];
// }

const generateTagsArray = (alltags: TagItem[]) => {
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

export default generateTagsArray
