import database from "@/infra/database.js";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const [, databaseMaxConnectionsResult] = await Promise.all([
    database.query("SHOW server_version;"),
    database.query("SHOW max_connections;"),
  ]);

  // Versão errada de propósito para o CI falhar.
  const databaseVersion = "16.0";
  const databaseMaxConnections = Number(
    databaseMaxConnectionsResult.rows[0].max_connections,
  );

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: databaseVersion,
        max_connections: databaseMaxConnections,
      },
    },
  });
}
