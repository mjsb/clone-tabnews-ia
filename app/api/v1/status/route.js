import database from "@/infra/database.js";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const [databaseVersionResult, databaseMaxConnectionsResult] =
    await Promise.all([
      database.query("SHOW server_version;"),
      database.query("SHOW max_connections;"),
    ]);

  const databaseVersion =
    databaseVersionResult.rows[0].server_version.split(" ")[0];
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
