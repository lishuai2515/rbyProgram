// utils/coze.js
export const callCozeAPI1 = async (query) => {
	try {
		const res = await uni.request({
			url: "https://api.coze.cn/v1/workflow/stream_resume",
			method: "POST",
			// enableChunked: true,
			header: {
				"Authorization": `Bearer ${query.cozeToken}`, // 替换为你的 API Key
				"Content-Type": "application/json",
				 'Accept': 'text/event-stream',
			},
			data: {
				parameters: {
					conversation_id: query.conversation_id,
				},
				workflow_id: query.workflow_id,
				event_id: query.event_id,
				interrupt_type: query.interrupt_type,
				resume_data: query.resume_data,
				input: query.input,
				question: query.question,
				stream: true // 非流式响应
			},
			timeout: 120000
		});
		// 提取 AI 回复内容
		// .data.messages.find(msg => msg.role === "assistant").content;
		return {
			success: true,
			data: res
		};
	} catch (error) {
		return {
			success: false,
			error: error.errMsg.includes('timeout') ? '请求超时，请重试' : '请求失败'
		}
	}
};