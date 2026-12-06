
import { useMemo, useState } from 'react';
import { Database, KeyRound, Link2, Table2 } from 'lucide-react';

import type {
  DatabaseTable,
  LiveDatabaseConfig,
} from './database.types';

interface LiveDatabaseProps {
  config: LiveDatabaseConfig;
  className?: string;
}

function LiveDatabase({
  config,
  className = '',
}: LiveDatabaseProps) {
  const [selectedTable, setSelectedTable] = useState(
    config.tables[0]?.name ?? '',
  );

  const [activeView, setActiveView] = useState<
    'records' | 'structure' | 'relations'
  >('records');

  const currentTable = useMemo<DatabaseTable | undefined>(
    () => config.tables.find((table) => table.name === selectedTable),
    [config.tables, selectedTable],
  );

  const relatedTables = config.relations.filter(
    (relation) =>
      relation.fromTable === selectedTable ||
      relation.toTable === selectedTable,
  );

  const formatValue = (value: unknown) => {
    if (value === null || value === undefined) {
      return 'NULL';
    }

    if (typeof value === 'boolean') {
      return value ? 'true' : 'false';
    }

    return String(value);
  };

  if (!currentTable) {
    return (
      <div className={`live-database ${className}`}>
        <p>No hay tablas disponibles para mostrar.</p>
      </div>
    );
  }

  return (
    <section
      className={`live-database ${className}`.trim()}
      aria-label={`Explorador de base de datos ${config.databaseName}`}
    >
      <header className="live-database__header">
        <div className="live-database__heading">
          <span className="live-database__icon">
            <Database size={21} />
          </span>

          <div>
            <span className="live-database__eyebrow">
              EXPLORADOR DE BASE DE DATOS
            </span>

            <h3 className="live-database__title">
              {config.databaseName}
            </h3>

            <p className="live-database__description">
              {config.description}
            </p>
          </div>
        </div>

        <span className="live-database__engine">
          {config.engine}
        </span>
      </header>

      <div className="live-database__workspace">
        <aside className="live-database__sidebar">
          <span className="live-database__sidebar-label">
            TABLAS ({config.tables.length})
          </span>

          <nav
            className="live-database__table-list"
            aria-label="Tablas de la base de datos"
          >
            {config.tables.map((table) => (
              <button
                key={table.name}
                type="button"
                className={`live-database__table-button ${
                  selectedTable === table.name
                    ? 'live-database__table-button--active'
                    : ''
                }`}
                onClick={() => {
                  setSelectedTable(table.name);
                  setActiveView('records');
                }}
                aria-pressed={selectedTable === table.name}
              >
                <Table2 size={16} />

                <span>{table.name}</span>

                <span className="live-database__table-count">
                  {table.records.length}
                </span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="live-database__main">
          <div className="live-database__table-heading">
            <div>
              <span className="live-database__eyebrow">
                TABLA SELECCIONADA
              </span>

              <h4>{currentTable.name}</h4>

              <p>{currentTable.description}</p>
            </div>

            <span className="live-database__record-count">
              {currentTable.records.length} registros
            </span>
          </div>

          <div className="live-database__tabs">
            <button
              type="button"
              className={
                activeView === 'records'
                  ? 'live-database__tab live-database__tab--active'
                  : 'live-database__tab'
              }
              onClick={() => setActiveView('records')}
            >
              Registros
            </button>

            <button
              type="button"
              className={
                activeView === 'structure'
                  ? 'live-database__tab live-database__tab--active'
                  : 'live-database__tab'
              }
              onClick={() => setActiveView('structure')}
            >
              Estructura
            </button>

            <button
              type="button"
              className={
                activeView === 'relations'
                  ? 'live-database__tab live-database__tab--active'
                  : 'live-database__tab'
              }
              onClick={() => setActiveView('relations')}
            >
              Relaciones
            </button>
          </div>

          {activeView === 'records' && (
            <div className="live-database__table-scroll">
              <table className="live-database__data-table">
                <thead>
                  <tr>
                    {currentTable.columns.map((column) => (
                      <th key={column.name}>
                        {column.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {currentTable.records.map((record) => (
                    <tr key={record.id}>
                      {currentTable.columns.map((column) => {
                        const value = record.values[column.name];

                        return (
                          <td
                            key={column.name}
                            className={
                              value === null
                                ? 'live-database__null'
                                : ''
                            }
                          >
                            {formatValue(value)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {currentTable.records.length === 0 && (
                    <tr>
                      <td
                        colSpan={currentTable.columns.length}
                        className="live-database__empty"
                      >
                        Esta tabla no contiene registros de demostración.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeView === 'structure' && (
            <div className="live-database__structure">
              {currentTable.columns.map((column) => (
                <div
                  className="live-database__column"
                  key={column.name}
                >
                  <div className="live-database__column-name">
                    {column.primaryKey ? (
                      <KeyRound size={15} />
                    ) : column.foreignKey ? (
                      <Link2 size={15} />
                    ) : (
                      <span className="live-database__column-dot" />
                    )}

                    <strong>{column.name}</strong>
                  </div>

                  <code>{column.type}</code>

                  <div className="live-database__column-flags">
                    {column.primaryKey && (
                      <span>PRIMARY KEY</span>
                    )}

                    {column.foreignKey && (
                      <span>FOREIGN KEY</span>
                    )}

                    {column.nullable === false && (
                      <span>NOT NULL</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

                   {activeView === 'relations' && (
            <div className="live-database__relations">
              {relatedTables.length > 0 ? (
                relatedTables.map((relation, index) => (
                  <article
                    className="live-database__relation"
                    key={`${relation.fromTable}-${relation.toTable}-${index}`}
                  >
                    <div className="live-database__relation-table">
                      <Table2 size={16} />
                      <strong>{relation.fromTable}</strong>
                      <code>{relation.fromColumn}</code>
                    </div>

                    <div className="live-database__relation-arrow">
                      <Link2 size={18} />
                      <span>RELACIÓN</span>
                    </div>

                    <div className="live-database__relation-table">
                      <Table2 size={16} />
                      <strong>{relation.toTable}</strong>
                      <code>{relation.toColumn}</code>
                    </div>

                    {relation.label && <p>{relation.label}</p>}
                  </article>
                ))
              ) : (
                <p className="live-database__empty">
                  No hay relaciones definidas para esta tabla.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="live-database__footer">
        <span>
          <span className="live-database__status-dot" />
          Entorno de demostración
        </span>

        <span>Solo lectura · Datos ficticios</span>
      </footer>
    </section>
  );
}

export default LiveDatabase;
