import { SwaggerOptions } from 'swagger-jsdoc';

const swaggerOptions: SwaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Family App API',
      version: '1.0.0',
      description: 'API documentation for the Family Application',
      contact: {
        name: 'Family App Support',
        url: 'https://example.com/support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'https://api.example.com',
        description: 'Production server'
      }
    ],
    security: [
      {
        OAuth2: []
      }
    ]
  },
  apis: ['./src/routes/*.ts']
};

export default swaggerOptions;