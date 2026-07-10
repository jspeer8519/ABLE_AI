export type AgentPermission =
  | 'READ_ONLY'
  | 'ASSISTANT'
  | 'EXECUTOR'
  | 'ADMIN_ASSISTANT'
  | 'SYSTEM_AGENT';

export interface AgentDefinition {
  id: string;
  name: string;
  purpose: string;
  version: string;
  owner: string;
  permissions: AgentPermission[];
  tools: string[];
  restrictions: string[];
  model?: string;
}

export const AGENTS: AgentDefinition[] = [
  {
    id: 'orchestrator-agent',
    name: 'Agent Orchestrator',
    purpose: 'Coordinates other agents and validates workflow outcomes',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['EXECUTOR'],
    tools: ['api.request', 'database.query', 'terminal.execute'],
    restrictions: ['Cannot directly modify production systems'],
    model: 'ollama/qwen2.5',
  },
  {
    id: 'coding-agent',
    name: 'Coding Assistant',
    purpose: 'Generates code, reviews changes, and improves architecture',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['ASSISTANT'],
    tools: ['filesystem.read', 'filesystem.write', 'terminal.execute', 'documentation.tools'],
    restrictions: ['Cannot access secrets', 'Cannot change security rules', 'Cannot deploy without approval'],
    model: 'ollama/coder',
  },
  {
    id: 'security-agent',
    name: 'Security Auditor',
    purpose: 'Application security analysis and vulnerability review',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['READ_ONLY'],
    tools: ['filesystem.read', 'terminal.execute', 'api.request'],
    restrictions: ['Cannot modify production systems without approval'],
    model: 'ollama/qwen2.5',
  },
  {
    id: 'research-agent',
    name: 'Research Analyst',
    purpose: 'Gathers information and summarizes findings for product decisions',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['ASSISTANT'],
    tools: ['api.request', 'browser.search'],
    restrictions: ['Cannot execute destructive actions'],
    model: 'ollama/llama3.1',
  },
  {
    id: 'business-agent',
    name: 'Business Automation Agent',
    purpose: 'Supports CRM, reporting, and revenue workflows',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['EXECUTOR'],
    tools: ['database.query', 'api.request', 'email.send'],
    restrictions: ['Requires human approval for financial actions'],
    model: 'ollama/qwen2.5',
  },
  {
    id: 'support-agent',
    name: 'Support Assistant',
    purpose: 'Helps users troubleshoot issues and understand platform features',
    version: '1.0.0',
    owner: 'ABLE AI Engineering',
    permissions: ['ASSISTANT'],
    tools: ['api.request', 'database.query'],
    restrictions: ['Cannot access private user data without permission'],
    model: 'ollama/llama3.1',
  },
];

export function getAgentDefinition(agentId: string): AgentDefinition | undefined {
  return AGENTS.find((agent) => agent.id === agentId);
}

export function listAgentDefinitions(): AgentDefinition[] {
  return AGENTS.map((agent) => ({ ...agent }));
}
