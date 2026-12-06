
import type { ApiSimulatorConfig } from '../components/ApiSimulator/api.types';

export const labGuardianApi: ApiSimulatorConfig = {
  title: 'LabGuardian API',
  baseUrl: 'https://api.labguardian.demo/v1',
  description:
    'API REST demostrativa para gestionar muestras, equipos y alertas de laboratorio.',

  endpoints: [
    {
      id: 'get-samples',
      name: 'Listar muestras',
      method: 'GET',
      path: '/samples',
      description: 'Obtiene el listado de muestras registradas.',

      params: {
        status: 'processing',
        limit: '10',
      },

      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer demo-token',
      },

      responseStatus: 200,
      responseStatusText: 'OK',

      responseBody: {
        success: true,
        total: 2,
        data: [
          {
            id: 'SAM-001',
            sampleType: 'Blood',
            status: 'processing',
            temperature: 4.2,
            riskLevel: 'low',
          },
          {
            id: 'SAM-002',
            sampleType: 'Serum',
            status: 'received',
            temperature: 8.5,
            riskLevel: 'high',
          },
        ],
      },
    },

    {
      id: 'get-sample',
      name: 'Consultar muestra',
      method: 'GET',
      path: '/samples/SAM-001',
      description: 'Consulta la información detallada de una muestra.',

      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer demo-token',
      },

      responseStatus: 200,
      responseStatusText: 'OK',

      responseBody: {
        success: true,
        data: {
          id: 'SAM-001',
          sampleType: 'Blood',
          status: 'processing',
          temperature: 4.2,
          collectionDate: '2026-12-04T09:30:00Z',
          transportTime: 45,
          processingTime: 20,
          equipmentId: 'EQ-001',
        },
      },
    },

    {
      id: 'create-sample',
      name: 'Registrar muestra',
      method: 'POST',
      path: '/samples',
      description: 'Registra una nueva muestra en el sistema.',

      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer demo-token',
      },

      requestBody: JSON.stringify(
        {
          sampleType: 'Blood',
          temperature: 4.5,
          transportTime: 30,
          equipmentId: 'EQ-001',
        },
        null,
        2,
      ),

      responseStatus: 201,
      responseStatusText: 'Created',

      responseBody: {
        success: true,
        message: 'Muestra registrada correctamente.',
        data: {
          id: 'SAM-003',
          sampleType: 'Blood',
          status: 'received',
          riskLevel: 'low',
        },
      },
    },

    {
      id: 'get-alerts',
      name: 'Consultar alertas',
      method: 'GET',
      path: '/alerts',
      description: 'Obtiene las alertas generadas por el sistema.',

      headers: {
        Accept: 'application/json',
        Authorization: 'Bearer demo-token',
      },

      responseStatus: 200,
      responseStatusText: 'OK',

      responseBody: {
        success: true,
        total: 2,
        data: [
          {
            id: 'ALT-001',
            sampleId: 'SAM-002',
            type: 'HIGH_TEMPERATURE',
            severity: 'high',
            message: 'La temperatura supera el límite permitido.',
          },
          {
            id: 'ALT-002',
            sampleId: 'SAM-004',
            type: 'PROCESSING_DELAY',
            severity: 'medium',
            message: 'El tiempo de procesamiento excedió el límite.',
          },
        ],
      },
    },

    {
      id: 'update-alert',
      name: 'Actualizar alerta',
      method: 'PATCH',
      path: '/alerts/ALT-001',
      description: 'Actualiza el estado de una alerta.',

      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer demo-token',
      },

      requestBody: JSON.stringify(
        {
          status: 'resolved',
        },
        null,
        2,
      ),

      responseStatus: 200,
      responseStatusText: 'OK',

      responseBody: {
        success: true,
        message: 'Alerta actualizada correctamente.',
        data: {
          id: 'ALT-001',
          status: 'resolved',
        },
      },
    },

    {
      id: 'delete-sample',
      name: 'Eliminar muestra',
      method: 'DELETE',
      path: '/samples/SAM-003',
      description: 'Simula la eliminación de una muestra.',

      headers: {
        Authorization: 'Bearer demo-token',
      },

      responseStatus: 200,
      responseStatusText: 'OK',

      responseBody: {
        success: true,
        message: 'Eliminación simulada correctamente.',
        deletedId: 'SAM-003',
      },
    },
  ],
};
