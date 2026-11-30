export const environment = {
  production: true,
  // Produccion (Vercel): backend publicado en Render.
  useFakeApi: false,
  platformProviderApiBaseUrl: 'https://avisum-api.onrender.com/api/v1',
  platformProviderConductoresEndpointPath: '/employees',
  platformProviderTurnosEndpointPath: '/shifts',
  platformProviderAlertasEndpointPath: '/alerts',
  platformProviderPasajerosEndpointPath: '/passenger-counts',
  platformProviderUnidadesEndpointPath: '/bus-units',
  platformProviderAdminEndpointPath: '/employees',
  platformProviderDriversEndpointPath: '/drivers',
  platformProviderSensorsEndpointPath: '/sensors',
};
