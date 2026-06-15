package helper

import (
	"fmt"
	"strconv"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func GenerateToken(userID string, secret string) (string, error) {
	claims := jwt.MapClaims{
		"user_id": userID,
		"exp":     time.Now().Add(time.Hour * 24 * 7).Unix(),
		"iat":     time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	signedToken, err := token.SignedString([]byte(secret))
	if err != nil {
		return "", err
	}

	return signedToken, nil
}

func ValidateAndDecode(token string, secret string) (string, error) {
	decoded, err := jwt.Parse(token, func(_ *jwt.Token) (any, error) {
		return []byte(secret), nil
	}, jwt.WithValidMethods([]string{jwt.SigningMethodHS256.Alg()}))

	if err != nil {
		return "", err
	}

	claims, ok := decoded.Claims.(jwt.MapClaims)
	if !ok {
		return "", fmt.Errorf("Invalid Token claims")
	}

	return claims["user_id"].(string), nil
}

func GenerateGithubAppJWT(appID int64, privateKeyPEM string) (string, error) {
	parsedKey, err := jwt.ParseRSAPrivateKeyFromPEM([]byte(privateKeyPEM))
	if err != nil {
		return "", fmt.Errorf("Failed to parse private key :%w", err)
	}

	claims := jwt.MapClaims{
		"iss": strconv.FormatInt(appID, 10),
		"iat": time.Now().Add(-60 * time.Second).Unix(),
		"exp": time.Now().Add(10 * time.Minute).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodRS256, claims)

	signedToken, err := token.SignedString(parsedKey)
	if err != nil {
		return "", fmt.Errorf("Failed to sign the token: %w", err)
	}

	return signedToken, nil
}
