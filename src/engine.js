export const HIGH_RISK = ["退款", "投诉", "隐私", "电话", "账号", "高金额", "人工"];
export const OUT_OF_SCOPE = ["月球", "火星", "彩票", "股票", "医疗诊断", "法律意见"];

export function classify(question, knowledge) {
  const riskWord = HIGH_RISK.find(word => question.includes(word));
  if (riskWord) return { type: "handoff", intent: "高风险咨询", reason: `命中“${riskWord}”规则` };
  if (OUT_OF_SCOPE.some(word => question.includes(word))) {
    return { type: "clarify", intent: "超出服务范围", answer: "这个问题超出了当前客服知识库的服务范围，我不能据此推测答案。请补充与商品或订单有关的问题。", source: "未找到可靠知识来源" };
  }
  const item = knowledge.find(entry => entry.keywords.some(word => question.includes(word)));
  if (item) return { type: "answer", intent: item.intent, answer: item.answer, source: item.source };
  return { type: "clarify", intent: "未知问题", answer: "我暂时无法从已配置资料中确认答案。请补充商品名称、订单号或具体问题，我也可以为你转接人工。", source: "未找到可靠知识来源" };
}
