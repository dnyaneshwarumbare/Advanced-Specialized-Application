// ============================================================
// TaskFlow Pro — Server Entry Point
// Apollo Server 4 + Express + GraphQL Subscriptions
// ============================================================

import express from 'express';
import cors from 'cors';
import http from 'http';
import jwt from 'jsonwebtoken';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';

import { typeDefs } from './graphql/typeDefs';
import { resolvers } from './graphql/resolvers';
import { users } from './data/store';
import { GraphQLContext, PublicUser } from './types';
import { computeAnalytics, generateDailyDigest } from './serverless/functions';

const JWT_SECRET = process.env.JWT_SECRET || 'taskflow-pro-secret-key-2025';
const PORT = process.env.PORT || 4000;

async function startServer(): Promise<void> {
  const app = express();
  const httpServer = http.createServer(app);

  // Create GraphQL schema
  const schema = makeExecutableSchema({ typeDefs, resolvers });

  // WebSocket server for subscriptions
  const wsServer = new WebSocketServer({
    server: httpServer,
    path: '/graphql',
  });
  const serverCleanup = useServer({ schema }, wsServer);

  // Apollo Server
  const server = new ApolloServer<GraphQLContext>({
    schema,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
  });

  await server.start();

  // Middleware
  app.use(cors<cors.CorsRequest>());
  app.use(express.json());

  // GraphQL endpoint
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }): Promise<GraphQLContext> => {
        const token = req.headers.authorization?.replace('Bearer ', '');
        let user: PublicUser | null = null;

        if (token) {
          try {
            const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
            const foundUser = users.find((u) => u.id === decoded.userId);
            if (foundUser) {
              const { password, ...publicUser } = foundUser;
              user = publicUser;
            }
          } catch {
            // Invalid token — proceed without authentication
          }
        }

        return { user };
      },
    })
  );

  // ---- Serverless Function Endpoints ----
  app.get('/api/analytics', async (_req, res) => {
    try {
      const analytics = await computeAnalytics();
      res.json({ success: true, data: analytics });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Analytics computation failed' });
    }
  });

  app.get('/api/digest', async (_req, res) => {
    try {
      const digest = await generateDailyDigest();
      res.json({ success: true, data: digest });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Digest generation failed' });
    }
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // Start server
  httpServer.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════╗
║           TaskFlow Pro — GraphQL Server           ║
╠═══════════════════════════════════════════════════╣
║  🚀 Server:        http://localhost:${PORT}          ║
║  📊 GraphQL:       http://localhost:${PORT}/graphql   ║
║  🔌 Subscriptions: ws://localhost:${PORT}/graphql     ║
║  📈 Analytics:     http://localhost:${PORT}/api/analytics ║
║  📋 Health:        http://localhost:${PORT}/api/health    ║
╚═══════════════════════════════════════════════════╝
    `);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
