const mysql = require('mysql2/promise');

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME
} = process.env;

let pool = null;

// Initialize Database (Create DB & Tables)
async function initDatabase() {
  try {
    // 1. First, connect without a specific database to ensure it exists
    const tempConnection = await mysql.createConnection({
      host: DB_HOST || 'localhost',
      port: DB_PORT || 3306,
      user: DB_USER || 'root',
      password: DB_PASSWORD || ''
    });

    console.log(`MySQL connected to ${DB_HOST || 'localhost'}:${DB_PORT || 3306}. Checking database...`);
    
    // Create DB if not exists
    const dbName = DB_NAME || 'food-predict';
    await tempConnection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    await tempConnection.end();

    console.log(`Database "${dbName}" confirmed/created.`);

    // 2. Establish our main connection pool to the target database
    pool = mysql.createPool({
      host: DB_HOST || 'localhost',
      port: DB_PORT || 3306,
      user: DB_USER || 'root',
      password: DB_PASSWORD || '',
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // 3. Create the users table if it doesn't exist
    const createUsersTableSQL = `
      CREATE TABLE IF NOT EXISTS \`users\` (
        \`id\` VARCHAR(255) NOT NULL,
        \`name\` VARCHAR(255) NOT NULL,
        \`email\` VARCHAR(255) NOT NULL,
        \`password\` VARCHAR(255) NOT NULL,
        \`createdAt\` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE KEY \`idx_users_email\` (\`email\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;

    await pool.query(createUsersTableSQL);
    console.log('MySQL schema initialized successfully (users table ready).');
  } catch (err) {
    console.error('MySQL database initialization failed:', err);
    throw err;
  }
}

// Helper query function
async function query(sql, params) {
  if (!pool) {
    throw new Error('Database pool not initialized. Call initDatabase() first.');
  }
  const [results] = await pool.execute(sql, params);
  return results;
}

module.exports = {
  initDatabase,
  query,
  getPool: () => pool
};
