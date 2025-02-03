export function transformNav(navArray, route) {
  // route 里可以拿到当前地址，比如 route.path
  return navArray.map((item) => {
    // 1) 将 title → label，href → to
    // 2) 如果有链接规则，可在此编写。这里示例简单处理
    const label = item.title;
    const to = item.href;
    const icon = item?.icon || undefined
    // 4) active 状态通过判断 route.path 是否以该 to 开头
    //const active = route.path.startsWith(to);

    // 5) 如果有外链（例如以 http 开头），可加 target='_blank'
    let target = undefined;
    if (to.startsWith("http")) {
      target = "_blank";
    }

    // 返回符合目标格式的对象
    return {
      label,
      to,
      icon,
      //active,
      target,
    };
  });
}
