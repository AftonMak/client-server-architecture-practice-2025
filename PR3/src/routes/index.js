const { echoRoute } = require('./echo');
const { resourcesRouter } = require('./resources');

function patchRouting(fastify) {
  fastify.register(echoRoute);

  // Встановлюємо префікс /api для ресурсів
  fastify.register(resourcesRouter, { prefix: '/api' });

  fastify.setErrorHandler((error, request, reply) => {
    fastify.log.error(error);
    if (error.validation) {
      return reply
        .status(error.statusCode || 400)
        .send({ error: 'Invalid request', message: error.message });
    }
    reply.status(500).send({ error: 'Internal Server Error' });
  });
}

module.exports = { patchRouting };
