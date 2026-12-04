// Douban: remove recommendations without changing normal search or following feeds.
// Quantumult X script-response-body; fail open on unexpected responses.
(function () {
  try {
    var path = $request.url.split("?")[0];
    var obj = JSON.parse($response.body);
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return $done({});
    if (/\/elendil\/recommend_feed$/.test(path) && Array.isArray(obj.items)) {
      obj.items = [];
      if (typeof obj.count === "number") obj.count = 0;
      if (typeof obj.new_item_count === "number") obj.new_item_count = 0;
      if (typeof obj.toast === "string") obj.toast = "";
    } else if (/\/search\/found_words$/.test(path) && Array.isArray(obj.words)) {
      obj.words = [];
      if (obj.top_word && typeof obj.top_word === "object") {
        obj.top_word.title = "";
        obj.top_word.uri = "";
      }
    } else if (/\/search\/hots$/.test(path) && Array.isArray(obj.subjects)) {
      ["roofs", "subjects", "top_groups", "gallery_topics", "follow_tv_groups", "hot_search_board", "suggestions"].forEach(function (key) {
        if (Array.isArray(obj[key])) obj[key] = [];
      });
      if (Object.prototype.hasOwnProperty.call(obj, "ad_info")) obj.ad_info = null;
    } else {
      return $done({});
    }
    return $done({body: JSON.stringify(obj)});
  } catch (e) {
    console.log("Douban clean: " + e.message);
    return $done({});
  }
})();
