// 小红书搜索净化 | Quantumult X
// 保留服务器响应结构，只清空两个搜索推荐接口中的列表。
(function () {
  const match = $request.url.match(/\/search\/(hot_list|trending)(?:[/?]|$)/);
  if (!match) return $done({});
  const endpoint = match[1];
  const key = endpoint === "hot_list" ? "items" : "queries";
  try {
    const obj = JSON.parse($response.body);
    let arrays = 0;
    let removed = 0;
    function clean(node) {
      if (!node || typeof node !== "object") return;
      for (const k of Object.keys(node)) {
        if (k === key && Array.isArray(node[k])) {
          arrays++;
          removed += node[k].length;
          node[k] = [];
        } else {
          clean(node[k]);
        }
      }
    }
    clean(obj.data);
    console.log("[小红书搜索净化] " + endpoint + ": 匹配列表 " + arrays + "，清空条目 " + removed);
    if (!arrays) return $done({});
    return $done({body: JSON.stringify(obj)});
  } catch (e) {
    console.log("[小红书搜索净化] " + endpoint + ": JSON 解析失败，保留原响应");
    return $done({});
  }
})();
