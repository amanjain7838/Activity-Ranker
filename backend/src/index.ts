import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './schema/typeDefs';
import { resolvers } from './resolvers';

const PORT = process.env.PORT || 4000;

async function startServer() {
    const app = express();

    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    await server.start();
    app.use(cors<cors.CorsRequest>({
      origin: ['http://localhost:3000', 'http://localhost:5173'],
    }));

    app.use(
        '/graphql',
        express.json(),
        expressMiddleware(server)
    );

    app.listen(PORT, () => {
        console.log(`Server ready at http://localhost:${PORT}/graphql`);
    });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
