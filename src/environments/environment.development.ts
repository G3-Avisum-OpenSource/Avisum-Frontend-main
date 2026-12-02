export const environment = {
  production: false,
  // Desarrollo: backend Spring Boot local (repo avisum-backend) en localhost:9090.
  // Sin backend: useFakeApi: true, o json-server (npm run server) con la URL http://localhost:3000/api/v1
  useFakeApi: false,
  platformProviderApiBaseUrl: 'http://localhost:9090/api/v1',
  platformProviderConductoresEndpointPath: '/employees',
  platformProviderTurnosEndpointPath: '/shifts',
  platformProviderAlertasEndpointPath: '/alerts',
  platformProviderPasajerosEndpointPath: '/passenger-counts',
  platformProviderUnidadesEndpointPath: '/bus-units',
  platformProviderAdminEndpointPath: '/employees',
  platformProviderDriversEndpointPath: '/drivers',
  platformProviderSensorsEndpointPath: '/sensors',
};
