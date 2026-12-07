// 小红书搜索净化 | Quantumult X
// Map Local 等效：直接返回 HTTP 200 JSON，不向原接口请求。
const hot = {"code":0,"success":true,"msg":"","data":{"result":{"success":true},"word_request_id":"","items":[],"is_new_hot_list_exp":true,"background_color":{},"scene":"","title":"","hot_list_id":"","host":""}};
const trending = {"code":0,"success":true,"data":{}};
const endpoint = /\/search\/hot_list(?:\?|$)/.test($request.url) ? "hot_list" : "trending";
console.log("[小红书搜索净化] echo " + endpoint);
$done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"application/json"},body:JSON.stringify(endpoint === "hot_list" ? hot : trending)});
