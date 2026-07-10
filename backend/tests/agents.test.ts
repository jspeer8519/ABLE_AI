import { listAgents, runAgent, getAgentStatus } from '../src/services/agents/agents.service';

describe('agent framework', () => {
  it('exposes the documented core agents with permissions and tools', () => {
    const agents = listAgents();

    expect(agents.map((agent) => agent.id)).toEqual(
      expect.arrayContaining(['orchestrator-agent', 'security-agent', 'coding-agent']),
    );

    const securityAgent = agents.find((agent) => agent.id === 'security-agent');
    expect(securityAgent).toMatchObject({
      name: 'Security Auditor',
      permissions: ['READ_ONLY'],
      tools: ['filesystem.read', 'terminal.execute'],
    });
  });

  it('creates executions with structured metadata and a completed result', async () => {
    const execution = await runAgent('security-agent', 'Scan the authentication flow');

    expect(execution.status).toBe('completed');
    expect(execution.logs).toEqual(
      expect.arrayContaining([expect.stringContaining('Execution queued')]),
    );
    expect(execution.result).toContain('security-agent');
    expect(execution.metadata).toMatchObject({
      purpose: 'Application security analysis and vulnerability review',
      permissions: ['READ_ONLY'],
    });

    const storedExecution = await getAgentStatus(execution.executionId);
    expect(storedExecution.executionId).toBe(execution.executionId);
  });
});
