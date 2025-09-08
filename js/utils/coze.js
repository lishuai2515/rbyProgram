export const callCozeAPI = async (query) => {
	 try {
	    const res = await uni.request({
	      url: "https://api.coze.cn/v1/workflow/stream_run",
	      method: "POST",
	      header: {
	        "Authorization": `Bearer ${query.cozeToken}`,
	        "Content-Type": "application/json"
	      },
	      data: query,
	      timeout: 15000 // 30秒超时（单位：毫秒）
	    });
	
	    // 提取 AI 回复内容（根据实际接口结构调整）
	    // const reply = res.data.messages.find(msg => msg.role === "assistant")?.content;
	    return {
	      success: true,
	      data: res
	    };
	  } catch (error) {
	    // 捕获超时或其他网络错误
	    return {
	      success: false,
	      error: error.errMsg.includes('timeout') ? '请求超时，请重试' : '请求失败'
	    };
	  }
};