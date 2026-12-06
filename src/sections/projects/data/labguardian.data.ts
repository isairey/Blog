
import type { LiveDatabaseConfig } from '../components/LiveDatabase/database.types';

export const labGuardianDatabase: LiveDatabaseConfig = {
  databaseName: 'labguardian_db',
  engine: 'PostgreSQL',
  description:
    'Base de datos demostrativa para la trazabilidad y supervisión de muestras clínicas.',

  tables: [
    {
      name: 'samples',
      description: 'Registro y estado de las muestras de laboratorio.',
      columns: [
        { name: 'id', type: 'UUID', primaryKey: true },
        { name: 'sample_code', type: 'VARCHAR(50)' },
        { name: 'sample_type', type: 'VARCHAR(100)' },
        { name: 'status', type: 'VARCHAR(30)' },
        { name: 'temperature', type: 'DECIMAL(5,2)' },
        { name: 'created_at', type: 'TIMESTAMP' },
      ],
      records: [
        {
          id: 'sample-1',
          values: {
            id: 'SMP-001',
            sample_code: 'LAB-2026-001',
            sample_type: 'Sangre',
            status: 'received',
            temperature: 4.2,
            created_at: '2026-12-01 08:30:00',
          },
        },
        {
          id: 'sample-2',
          values: {
            id: 'SMP-002',
            sample_code: 'LAB-2026-002',
            sample_type: 'Suero',
            status: 'processing',
            temperature: 5.8,
            created_at: '2026-12-01 09:15:00',
          },
        },
        {
          id: 'sample-3',
          values: {
            id: 'SMP-003',
            sample_code: 'LAB-2026-003',
            sample_type: 'Orina',
            status: 'completed',
            temperature: 3.9,
            created_at: '2026-12-01 10:00:00',
          },
        },
      ],
    },

    {
      name: 'sample_events',
      description: 'Historial de eventos y movimientos de las muestras.',
      columns: [
        { name: 'id', type: 'UUID', primaryKey: true },
        { name: 'sample_id', type: 'UUID', foreignKey: true },
        { name: 'event_type', type: 'VARCHAR(50)' },
        { name: 'description', type: 'TEXT' },
        { name: 'event_date', type: 'TIMESTAMP' },
      ],
      records: [
        {
          id: 'event-1',
          values: {
            id: 'EVT-001',
            sample_id: 'SMP-001',
            event_type: 'RECEIVED',
            description: 'Muestra recibida en laboratorio',
            event_date: '2026-12-01 08:30:00',
          },
        },
        {
          id: 'event-2',
          values: {
            id: 'EVT-002',
            sample_id: 'SMP-002',
            event_type: 'PROCESSING',
            description: 'Inicio del procesamiento',
            event_date: '2026-12-01 09:20:00',
          },
        },
      ],
    },

    {
      name: 'equipment',
      description: 'Equipos utilizados para el procesamiento y almacenamiento.',
      columns: [
        { name: 'id', type: 'UUID', primaryKey: true },
        { name: 'name', type: 'VARCHAR(100)' },
        { name: 'equipment_type', type: 'VARCHAR(50)' },
        { name: 'status', type: 'VARCHAR(30)' },
        { name: 'temperature', type: 'DECIMAL(5,2)' },
      ],
      records: [
        {
          id: 'equipment-1',
          values: {
            id: 'EQ-001',
            name: 'Refrigerador principal',
            equipment_type: 'REFRIGERATOR',
            status: 'active',
            temperature: 4.0,
          },
        },
        {
          id: 'equipment-2',
          values: {
            id: 'EQ-002',
            name: 'Centrífuga A',
            equipment_type: 'CENTRIFUGE',
            status: 'active',
            temperature: null,
          },
        },
      ],
    },

    {
      name: 'alerts',
      description: 'Alertas relacionadas con riesgos y condiciones anormales.',
      columns: [
        { name: 'id', type: 'UUID', primaryKey: true },
        { name: 'sample_id', type: 'UUID', foreignKey: true },
        { name: 'severity', type: 'VARCHAR(20)' },
        { name: 'message', type: 'TEXT' },
        { name: 'resolved', type: 'BOOLEAN' },
      ],
      records: [
        {
          id: 'alert-1',
          values: {
            id: 'ALT-001',
            sample_id: 'SMP-002',
            severity: 'warning',
            message: 'Temperatura fuera del rango esperado',
            resolved: false,
          },
        },
        {
          id: 'alert-2',
          values: {
            id: 'ALT-002',
            sample_id: 'SMP-001',
            severity: 'info',
            message: 'Muestra registrada correctamente',
            resolved: true,
          },
        },
      ],
    },

    {
      name: 'users',
      description: 'Usuarios responsables de las operaciones del laboratorio.',
      columns: [
        { name: 'id', type: 'UUID', primaryKey: true },
        { name: 'name', type: 'VARCHAR(120)' },
        { name: 'email', type: 'VARCHAR(150)' },
        { name: 'role', type: 'VARCHAR(30)' },
        { name: 'active', type: 'BOOLEAN' },
      ],
      records: [
        {
          id: 'user-1',
          values: {
            id: 'USR-001',
            name: 'Ana López',
            email: 'ana@example.test',
            role: 'ADMIN',
            active: true,
          },
        },
        {
          id: 'user-2',
          values: {
            id: 'USR-002',
            name: 'Carlos Méndez',
            email: 'carlos@example.test',
            role: 'TECHNICIAN',
            active: true,
          },
        },
      ],
    },
  ],

  relations: [
    {
      fromTable: 'sample_events',
      fromColumn: 'sample_id',
      toTable: 'samples',
      toColumn: 'id',
      label: 'Una muestra tiene múltiples eventos',
    },
    {
      fromTable: 'alerts',
      fromColumn: 'sample_id',
      toTable: 'samples',
      toColumn: 'id',
      label: 'Una muestra puede generar alertas',
    },
  ],
};


