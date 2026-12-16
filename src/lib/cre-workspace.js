import { createClient } from "@tactordagents/sdk";

const names = ["Treasury", "Liquidity", "Payment", "Rebalance"];

/** Map UI ordering to CRE priorities; map allocation results back by intent ID. */
export function allocateWorkspace(balance, requests, priority, partial) {
  const order = priority === "payment" ? [2,0,1,3] : priority === "smallest" ? [0,1,2,3].sort((a,b) => requests[a]-requests[b]) : [0,1,2,3];
  const intents = names.map((agent,i) => ({
    id: String(i),
    agent,
    amount: requests[i],
    priority: names.length - order.indexOf(i),
    allowPartial: partial
  }));
  const plan = createClient({capacity:balance}).simulateAllocation(intents);
  return names.map((_,i) => plan.allocations.find(a => a.id === String(i)).allocated);
}
