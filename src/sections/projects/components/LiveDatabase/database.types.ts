
export type DatabaseValue = string | number | boolean | null;

export interface DatabaseColumn {
  name: string;
  type: string;
  primaryKey?: boolean;
  foreignKey?: boolean;
  nullable?: boolean;
}

export interface DatabaseRecord {
  id: string;
  values: Record<string, DatabaseValue>;
}

export interface DatabaseRelation {
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
  label?: string;
}

export interface DatabaseTable {
  name: string;
  description: string;
  columns: DatabaseColumn[];
  records: DatabaseRecord[];
}

export interface LiveDatabaseConfig {
  databaseName: string;
  engine: string;
  description: string;
  tables: DatabaseTable[];
  relations: DatabaseRelation[];
}
