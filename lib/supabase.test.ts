import { describe, it, expect, vi, beforeEach } from 'vitest';

const createClientMock = vi.fn(() => ({}));
vi.mock('@supabase/supabase-js', () => ({ createClient: createClientMock }));

describe('getSupabase', () => {
  beforeEach(() => {
    vi.resetModules();
    createClientMock.mockClear();
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_SECRET_KEY = 'test-key';
  });

  it('sends every Supabase request with cache: no-store so study mode never sees stale cards', async () => {
    // Arrange
    const fetchSpy = vi.fn().mockResolvedValue(new Response('[]'));
    vi.stubGlobal('fetch', fetchSpy);
    const { getSupabase } = await import('./supabase');

    // Act
    getSupabase();
    const options = createClientMock.mock.calls[0][2] as {
      global: { fetch: (url: string, init?: RequestInit) => Promise<Response> };
    };
    await options.global.fetch('https://example.supabase.co/rest/v1/cards', { method: 'GET' });

    // Assert
    expect(fetchSpy).toHaveBeenCalledWith('https://example.supabase.co/rest/v1/cards', {
      method: 'GET',
      cache: 'no-store',
    });
    vi.unstubAllGlobals();
  });

  it('throws a clear error when env vars are missing', async () => {
    // Arrange
    delete process.env.SUPABASE_SECRET_KEY;
    const { getSupabase } = await import('./supabase');

    // Act + Assert
    expect(() => getSupabase()).toThrow('Missing SUPABASE_URL or SUPABASE_SECRET_KEY');
  });
});
