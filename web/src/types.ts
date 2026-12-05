export type ModelAlias = "opus" | "sonnet" | "haiku";

export interface Agent {
  id: string;
  firstName: string;
  voice: string;
  style: string;
  model: ModelAlias;
  modelId: string;
  group: string;
  role: string;
  description: string;
  isCoordinator: boolean;
  knowledgeFileCount: number;
}

export type Status = "waiting" | "streaming" | "done" | "cut" | "error";

export interface Reply {
  agent: string;
  text: string;
  status: Status;
  error?: string;
  model?: string;
  fallback?: string;
}

export interface UserMessage {
  kind: "user";
  text: string;
}

export interface AgentMessage extends Reply {
  kind: "agent";
}

export interface TeamTurn {
  kind: "team";
  question: string;
  stage: "planning" | "experts" | "synthesizing" | "done" | "error";
  error?: string;
  restatement?: string;
  assumptions?: string[];
  experts: (Reply & { firstName: string; brief: string })[];
  final?: Reply;
}

export type ChatItem = UserMessage | AgentMessage | TeamTurn;
