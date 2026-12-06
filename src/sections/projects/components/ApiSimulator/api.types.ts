
export type ApiMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE';

export interface ApiEndpoint {
  id: string;
  name: string;
  method: ApiMethod;
  path: string;
  description: string;

  params?: Record<string, string>;

  headers?: Record<string, string>;

  requestBody?: string;

  responseStatus: number;
  responseStatusText: string;
  responseBody: unknown;
}

export interface ApiSimulatorConfig {
  title: string;
  baseUrl: string;
  description: string;
  endpoints: ApiEndpoint[];
}

export interface ApiResponse {
  status: number;
  statusText: string;
  body: unknown;
  duration: string;
  timestamp: string;
}
