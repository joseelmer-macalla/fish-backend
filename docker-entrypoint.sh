#!/bin/bash
set -e

DB_USER="${DB_USER:-fish_admin}"
DB_PASSWORD="${DB_PASSWORD:-password}"
DB_NAME="${DB_NAME:-fish_monitoring}"

# Start PostgreSQL
service postgresql start

# Wait for PostgreSQL to accept connections
until pg_isready -U postgres; do
  sleep 1
done

# Create user with password and full access (superuser)
cat <<-EOSQL | su postgres -c 'psql -v ON_ERROR_STOP=1 -f -'
  DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${DB_USER}') THEN
      CREATE ROLE ${DB_USER} WITH LOGIN SUPERUSER CREATEDB CREATEROLE PASSWORD '${DB_PASSWORD}';
    ELSE
      ALTER ROLE ${DB_USER} WITH PASSWORD '${DB_PASSWORD}' SUPERUSER CREATEDB CREATEROLE;
    END IF;
  END \$\$;
EOSQL

# Create database owned by user (idempotent)
su postgres -c "createdb -O ${DB_USER} ${DB_NAME}" 2>/dev/null || true

# Grant full access to schema and future tables
cat <<-EOSQL | su postgres -c "psql -v ON_ERROR_STOP=1 -d ${DB_NAME} -f -"
  GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};
  GRANT ALL ON SCHEMA public TO ${DB_USER};
  GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ${DB_USER};
  GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ${DB_USER};
  ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO ${DB_USER};
EOSQL

# Start NestJS app (TypeORM synchronize will create tables)
exec node dist/main.js
