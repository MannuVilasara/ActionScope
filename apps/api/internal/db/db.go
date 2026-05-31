package db

import (
	"api/internal/logger"
	"context"

	"github.com/golang-migrate/migrate/v4"

	// Register golang-migrate postgres driver
	_ "github.com/golang-migrate/migrate/v4/database/postgres"
	// Register golang-migrate file source
	_ "github.com/golang-migrate/migrate/v4/source/file"
	"github.com/jackc/pgx/v5/pgxpool"
)

var Pool *pgxpool.Pool

func Connect(databaseURL string) {
	ctx := context.Background()

	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		logger.Fatal("Unable to connect to database: %v\n", err)
	}

	err = pool.Ping(ctx)
	if err != nil {
		logger.Fatal("Unable to ping database: %v\n", err)
	}

	logger.Info("Successfully connected to PostgreSQL!")

	Pool = pool
}

func RunMigrations(databaseURL string) {
	m, err := migrate.New("file://internal/db/migrations", databaseURL)

	if err != nil {
		logger.Fatal("Failed to initialize migrations: %v", err)
	}

	err = m.Up()

	if err != nil {
		if err == migrate.ErrNoChange {
			logger.Info("No migrations to apply")
		} else {
			logger.Fatal("Failed to apply migrations: %v", err)
		}
	} else {
		logger.Info("Migrations Applied Successfully")
	}
}
