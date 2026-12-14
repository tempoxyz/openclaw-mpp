// OpenClaw 2026.12.2 exports the runtime helper but omits its declaration.
declare module 'openclaw/plugin-sdk/runtime-fetch' {
  export function fetchWithRuntimeDispatcherOrMockedGlobal(
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response>
}
