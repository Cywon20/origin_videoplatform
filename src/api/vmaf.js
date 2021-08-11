import service from "./request.js";

export function GetCode(params){
	return service.request({
		url:'',
		method: 'get',
		params:params,
	})
}