// 小红书搜索净化 | Quantumult X
const hot = {"code":0,"success":true,"msg":"","data":{"result":{"success":true},"word_request_id":"","items":[],"is_new_hot_list_exp":true,"background_color":{},"scene":"","title":"","hot_list_id":"","host":""}};
const trending = {"code":0,"success":true,"data":{}};
const payload = /\/search\/hot_list(?:\?|$)/.test($request.url) ? hot : trending;
$done({
  status: "HTTP/1.1 200 OK",
  headers: {"Content-Type": "application/json; charset=utf-8"},
  body: JSON.stringify(payload)
});
