import { describe, expect, it } from 'bun:test';

import { CONNECTOR_LIST } from '@/mcp/catalog';

describe('connector catalog', () => {
  it('lists AI/ML API as a sign-in connector on its exact MCP host', () => {
    const aimlapiConnector = CONNECTOR_LIST.find(
      (connector) => connector.name === 'aimlapi',
    );
    expect(aimlapiConnector).toBeDefined();
    expect(aimlapiConnector?.label).toBe('AI/ML API');
    expect(aimlapiConnector?.auth).toBe('oauth');
    const connectorUrl = new URL(aimlapiConnector?.url ?? '');
    expect(connectorUrl.protocol).toBe('https:');
    expect(connectorUrl.hostname).toBe('mcp.aimlapi.com');
    expect(connectorUrl.pathname).toBe('/mcp');
    expect(aimlapiConnector?.description).toContain('billed per run');
  });
});
