package storage

import (
	"api/internal/config"
	"api/internal/logger"
	"context"
	"io"
	"time"

	"github.com/minio/minio-go/v7"
	"github.com/minio/minio-go/v7/pkg/credentials"
)

var MinioClient *minio.Client

var BucketName = "actionscope-logs"

func InitMinio(cfg *config.Config) {
	logger.Info("Initializing MinIO")
	var err error
	MinioClient, err = minio.New(cfg.MinioEndpoint, &minio.Options{
		Creds: credentials.NewStaticV4(
			cfg.MinioAccessKey,
			cfg.MinioSecretKey,
			"",
		),
		Secure: cfg.MinioUseSSL,
	})
	if err != nil {
		logger.Fatal("Failed to initialize MinIO")
	}

	ctx := context.Background()

	exists, err := MinioClient.BucketExists(ctx, BucketName)
	if err != nil {
		logger.Fatal("Failed to check if bucket exists")
	}

	if !exists {
		logger.Info("Bucket does not exist, creating bucket")
	
		err = MinioClient.MakeBucket(ctx, BucketName, minio.MakeBucketOptions{})
		if err != nil {
			logger.Fatal("Failed to create bucket")
		}
	}

	logger.Info("MinIO initialized successfully")
}


func UploadLog(ctx context.Context, objectKey string, reader io.Reader, objectSize int64) error {
	_, err := MinioClient.PutObject(ctx, BucketName, objectKey, reader, objectSize, minio.PutObjectOptions{
		ContentType: "text/plain",
	})
	if err != nil {
		logger.Error("Failed to upload log: %v", err)
	}
	return err
}

func GeneratePresignedURL(ctx context.Context, objectKey string ) (string, error) {
	presignedURL, err := MinioClient.PresignedGetObject(ctx, BucketName, objectKey, time.Hour*24, nil)
	if err != nil {
		logger.Error("Failed to generate presigned URL %v", err)
		return "", err
	}
	return presignedURL.String(), nil
}