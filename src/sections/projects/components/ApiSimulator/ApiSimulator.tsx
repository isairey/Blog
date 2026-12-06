
import { useMemo, useState } from 'react';

import {
  Activity,
  Braces,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  Database,
  FileJson,
  Play,
  RotateCcw,
  Server,
  Terminal,
  Trash2,
  Wifi,
  WifiOff,
  XCircle,
} from 'lucide-react';

import type {
  ApiEndpoint,
  ApiResponse,
  ApiSimulatorConfig,
} from './api.types';

interface ApiSimulatorProps {
  config: ApiSimulatorConfig;
  className?: string;
}

type RequestTab = 'params' | 'headers' | 'body';

interface ConsoleLog {
  id: number;
  time: string;
  type: 'info' | 'success' | 'error' | 'command';
  message: string;
}

function ApiSimulator({
  config,
  className = '',
}: ApiSimulatorProps) {
  const [selectedEndpointId, setSelectedEndpointId] = useState(
    config.endpoints[0]?.id ?? '',
  );

  const [activeTab, setActiveTab] = useState<RequestTab>('body');

  const [requestBody, setRequestBody] = useState('');

  const [response, setResponse] = useState<ApiResponse | null>(null);

  const [logs, setLogs] = useState<ConsoleLog[]>([
    {
      id: 1,
      time: new Date().toLocaleTimeString(),
      type: 'success',
      message: 'API Console initialized successfully.',
    },
    {
      id: 2,
      time: new Date().toLocaleTimeString(),
      type: 'info',
      message: `Environment: ${config.baseUrl}`,
    },
    {
      id: 3,
      time: new Date().toLocaleTimeString(),
      type: 'info',
      message: `${config.endpoints.length} endpoints loaded.`,
    },
  ]);

  const [copied, setCopied] = useState(false);

  const [isExecuting, setIsExecuting] = useState(false);

  const selectedEndpoint = useMemo(
    () =>
      config.endpoints.find(
        (endpoint) => endpoint.id === selectedEndpointId,
      ),
    [config.endpoints, selectedEndpointId],
  );

  const methodClass = (method: string) =>
    `api-simulator__method api-simulator__method--${method.toLowerCase()}`;

  const addLog = (
    type: ConsoleLog['type'],
    message: string,
  ) => {
    setLogs((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        time: new Date().toLocaleTimeString(),
        type,
        message,
      },
    ]);
  };

  const handleSelectEndpoint = (endpoint: ApiEndpoint) => {
    setSelectedEndpointId(endpoint.id);
    setRequestBody(endpoint.requestBody ?? '');
    setResponse(null);
    setActiveTab(
      endpoint.requestBody ? 'body' : 'params',
    );

    addLog(
      'info',
      `Endpoint selected: ${endpoint.method} ${endpoint.path}`,
    );
  };

  const handleExecute = () => {
    if (!selectedEndpoint || isExecuting) return;

    addLog(
      'command',
      `${selectedEndpoint.method} ${selectedEndpoint.path}`,
    );

    if (
      selectedEndpoint.requestBody &&
      ['POST', 'PUT', 'PATCH'].includes(selectedEndpoint.method)
    ) {
      try {
        JSON.parse(requestBody);
      } catch {
        const errorResponse: ApiResponse = {
          status: 400,
          statusText: 'Bad Request',
          duration: '0 ms',
          timestamp: new Date().toLocaleTimeString(),
          body: {
            success: false,
            error: 'JSON inválido',
            message: 'Revisa la sintaxis del cuerpo de la petición.',
          },
        };

        setResponse(errorResponse);
        addLog('error', '400 Bad Request: Invalid JSON body.');
        return;
      }
    }

    setIsExecuting(true);
    setResponse(null);

    addLog('info', 'Dispatching simulated request...');

    window.setTimeout(() => {
      const newResponse: ApiResponse = {
        status: selectedEndpoint.responseStatus,
        statusText: selectedEndpoint.responseStatusText,
        body: selectedEndpoint.responseBody,
        duration: '24 ms · SIMULATED',
        timestamp: new Date().toLocaleTimeString(),
      };

      setResponse(newResponse);
      setIsExecuting(false);

      if (newResponse.status >= 400) {
        addLog(
          'error',
          `${newResponse.status} ${newResponse.statusText}`,
        );
      } else {
        addLog(
          'success',
          `${newResponse.status} ${newResponse.statusText} — Request completed.`,
        );
      }
    }, 450);
  };

  const handleReset = () => {
    if (!selectedEndpoint) return;

    setRequestBody(selectedEndpoint.requestBody ?? '');
    setResponse(null);

    addLog('info', 'Request body restored to default.');
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleCopy = async () => {
    if (!response) return;

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(response.body, null, 2),
      );

      setCopied(true);

      addLog('success', 'Response JSON copied to clipboard.');

      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
      addLog('error', 'Unable to access clipboard.');
    }
  };

  if (!selectedEndpoint) {
    return (
      <section className={`api-simulator ${className}`.trim()}>
        <div className="api-simulator__console">
          <p>No hay endpoints configurados.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`api-simulator ${className}`.trim()}
      aria-label="API Developer Console"
    >
      <div className="api-simulator__console">

        {/* TOP BAR */}

        <header className="api-simulator__header">
          <div className="api-simulator__window-controls">
            <span />
            <span />
            <span />
          </div>

          <div className="api-simulator__brand">
            <Terminal size={17} />

            <span>LABGUARDIAN</span>

            <span className="api-simulator__brand-divider">
              /
            </span>

            <span className="api-simulator__brand-muted">
              API CONSOLE
            </span>
          </div>

          <div className="api-simulator__environment">
            <span className="api-simulator__status-dot" />
            SYSTEM ONLINE
          </div>
        </header>

        {/* CONSOLE WORKSPACE */}

        <div className="api-simulator__workspace">

          {/* ENDPOINT SIDEBAR */}

          <aside className="api-simulator__sidebar">
            <div className="api-simulator__sidebar-heading">
              <div>
                <Database size={14} />
                <span>API EXPLORER</span>
              </div>

              <span className="api-simulator__endpoint-count">
                {config.endpoints.length}
              </span>
            </div>

            <div className="api-simulator__collection">
              <ChevronRight size={13} />
              <span>{config.title}</span>
            </div>

            <div className="api-simulator__endpoint-list">
              {config.endpoints.map((endpoint) => (
                <button
                  type="button"
                  key={endpoint.id}
                  className={`api-simulator__endpoint ${
                    selectedEndpointId === endpoint.id
                      ? 'api-simulator__endpoint--active'
                      : ''
                  }`}
                  onClick={() => handleSelectEndpoint(endpoint)}
                  aria-pressed={selectedEndpointId === endpoint.id}
                >
                  <span className={methodClass(endpoint.method)}>
                    {endpoint.method}
                  </span>

                  <span className="api-simulator__endpoint-info">
                    <strong>{endpoint.name}</strong>
                    <small>{endpoint.path}</small>
                  </span>

                  {selectedEndpointId === endpoint.id && (
                    <ChevronRight size={14} />
                  )}
                </button>
              ))}
            </div>

            <div className="api-simulator__sidebar-footer">
              <Wifi size={13} />
              <span>LOCAL ENVIRONMENT</span>
            </div>
          </aside>

          {/* MAIN CONSOLE */}

          <main className="api-simulator__main">

            {/* REQUEST HEADER */}

            <div className="api-simulator__request-heading">
              <div>
                <span className="api-simulator__eyebrow">
                  REQUEST TERMINAL
                </span>

                <h3>{selectedEndpoint.name}</h3>
              </div>

              <span className="api-simulator__readonly">
                <Database size={12} />
                MOCK SERVER
              </span>
            </div>

            <p className="api-simulator__description">
              {selectedEndpoint.description}
            </p>

            {/* COMMAND BAR */}

            <div className="api-simulator__url-bar">
              <span className={methodClass(selectedEndpoint.method)}>
                {selectedEndpoint.method}
              </span>

              <div className="api-simulator__url">
                <span>{config.baseUrl}</span>
                <strong>{selectedEndpoint.path}</strong>
              </div>

              <button
                type="button"
                className="api-simulator__send"
                onClick={handleExecute}
                disabled={isExecuting}
              >
                <Play size={14} fill="currentColor" />

                {isExecuting ? 'RUNNING' : 'EXECUTE'}
              </button>
            </div>

            {/* REQUEST EDITOR */}

            <div className="api-simulator__request-panel">
              <div className="api-simulator__panel-heading">
                <div>
                  <Terminal size={14} />
                  <span>REQUEST CONFIGURATION</span>
                </div>

                <span>01</span>
              </div>

              <div className="api-simulator__tabs">
                <button
                  type="button"
                  className={
                    activeTab === 'params'
                      ? 'api-simulator__tab api-simulator__tab--active'
                      : 'api-simulator__tab'
                  }
                  onClick={() => setActiveTab('params')}
                >
                  Params
                </button>

                <button
                  type="button"
                  className={
                    activeTab === 'headers'
                      ? 'api-simulator__tab api-simulator__tab--active'
                      : 'api-simulator__tab'
                  }
                  onClick={() => setActiveTab('headers')}
                >
                  Headers
                </button>

                <button
                  type="button"
                  className={
                    activeTab === 'body'
                      ? 'api-simulator__tab api-simulator__tab--active'
                      : 'api-simulator__tab'
                  }
                  onClick={() => setActiveTab('body')}
                >
                  Body
                  {selectedEndpoint.requestBody && (
                    <span className="api-simulator__tab-dot" />
                  )}
                </button>
              </div>

              {activeTab === 'params' && (
                <div className="api-simulator__key-values">
                  {Object.entries(selectedEndpoint.params ?? {}).length ? (
                    Object.entries(selectedEndpoint.params ?? {}).map(
                      ([key, value]) => (
                        <div
                          className="api-simulator__key-value"
                          key={key}
                        >
                          <span>{key}</span>
                          <code>{value}</code>

                          <span className="api-simulator__enabled">
                            ENABLED
                          </span>
                        </div>
                      ),
                    )
                  ) : (
                    <p className="api-simulator__empty">
                      // No query parameters configured.
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'headers' && (
                <div className="api-simulator__key-values">
                  {Object.entries(selectedEndpoint.headers ?? {}).length ? (
                    Object.entries(selectedEndpoint.headers ?? {}).map(
                      ([key, value]) => (
                        <div
                          className="api-simulator__key-value"
                          key={key}
                        >
                          <span>{key}</span>
                          <code>{value}</code>

                          <span className="api-simulator__enabled">
                            ENABLED
                          </span>
                        </div>
                      ),
                    )
                  ) : (
                    <p className="api-simulator__empty">
                      // No headers configured.
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'body' && (
                <div className="api-simulator__body-editor">
                  <div className="api-simulator__editor-heading">
                    <span>
                      <FileJson size={14} />
                      application/json
                    </span>

                    <button
                      type="button"
                      onClick={handleReset}
                    >
                      <RotateCcw size={12} />
                      RESET
                    </button>
                  </div>

                  <div className="api-simulator__code-editor">
                    <div className="api-simulator__line-numbers">
                      {requestBody.split('\n').map((_, index) => (
                        <span key={index}>{index + 1}</span>
                      ))}
                    </div>

                    <textarea
                      value={requestBody}
                      onChange={(event) =>
                        setRequestBody(event.target.value)
                      }
                      spellCheck={false}
                      placeholder={'{\n  // Write your JSON here\n}'}
                      aria-label="JSON request body"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* RESPONSE */}

            <div className="api-simulator__response">
              <div className="api-simulator__panel-heading">
                <div>
                  <Activity size={14} />
                  <span>SERVER RESPONSE</span>
                </div>

                <span>02</span>
              </div>

              {!response && !isExecuting && (
                <div className="api-simulator__response-empty">
                  <Braces size={34} />

                  <strong>Awaiting execution...</strong>

                  <p>
                    Execute a request to inspect the server response.
                  </p>

                  <span>
                    <span />
                    READY FOR REQUEST
                  </span>
                </div>
              )}

              {isExecuting && (
                <div className="api-simulator__response-empty">
                  <Activity size={32} className="api-simulator__loading" />

                  <strong>Executing request...</strong>

                  <p>Processing simulated API response.</p>
                </div>
              )}

              {response && (
                <>
                  <div className="api-simulator__response-meta">
                    <span
                      className={
                        response.status >= 400
                          ? 'api-simulator__status api-simulator__status--error'
                          : 'api-simulator__status'
                      }
                    >
                      {response.status} {response.statusText}
                    </span>

                    <span>
                      <Clock3 size={12} />
                      {response.duration}
                    </span>

                    <span>{response.timestamp}</span>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="api-simulator__copy"
                    >
                      {copied ? (
                        <Check size={13} />
                      ) : (
                        <Copy size={13} />
                      )}

                      {copied ? 'COPIED' : 'COPY JSON'}
                    </button>
                  </div>

                  <pre className="api-simulator__response-code">
                    <code>
                      {JSON.stringify(response.body, null, 2)}
                    </code>
                  </pre>
                </>
              )}
            </div>

            {/* TERMINAL LOGS */}

            <div className="api-simulator__terminal">
              <div className="api-simulator__terminal-heading">
                <div>
                  <Terminal size={14} />
                  <span>TERMINAL OUTPUT</span>
                </div>

                <button
                  type="button"
                  onClick={handleClearLogs}
                  title="Clear terminal"
                >
                  <Trash2 size={13} />
                  CLEAR
                </button>
              </div>

              <div className="api-simulator__logs">
                {logs.length === 0 && (
                  <p className="api-simulator__empty">
                    // Terminal cleared. Waiting for commands...
                  </p>
                )}

                {logs.map((log) => (
                  <div
                    key={log.id}
                    className={`api-simulator__log api-simulator__log--${log.type}`}
                  >
                    <span className="api-simulator__log-time">
                      [{log.time}]
                    </span>

                    <span className="api-simulator__log-prefix">
                      {log.type === 'success' && '✓'}
                      {log.type === 'error' && '✕'}
                      {log.type === 'info' && '›'}
                      {log.type === 'command' && '$'}
                    </span>

                    <span>{log.message}</span>
                  </div>
                ))}

                <div className="api-simulator__terminal-prompt">
                  <span>➜</span>
                  <span>labguardian-api</span>
                  <span>~</span>
                  <span className="api-simulator__cursor" />
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* STATUS BAR */}

        <footer className="api-simulator__footer">
          <div>
            <span className="api-simulator__status-dot" />
            <span>SIMULATION ACTIVE</span>
          </div>

          <div>
            <WifiOff size={12} />
            <span>NO EXTERNAL CONNECTION</span>
          </div>

          <div>
            <Server size={12} />
            <span>LOCAL MOCK SERVER</span>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default ApiSimulator;
