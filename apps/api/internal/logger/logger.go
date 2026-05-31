package logger

import (
	"fmt"
	"os"
	"time"
)

const (
	Reset  = "\033[0m"
	Red    = "\033[31m"
	Green  = "\033[32m"
	Yellow = "\033[33m"
	Blue   = "\033[34m"
	Purple = "\033[35m"
	Cyan   = "\033[36m"
	Gray   = "\033[37m"
)

func Info(message string, args ...any) {
	timestamp := time.Now().Format("15:04:05")

	prefix := fmt.Sprintf("%s[INFO]%s", Cyan, Reset)

	fmt.Printf("%s %s %s\n", timestamp, prefix, fmt.Sprintf(message, args...))
}

func Warn(message string, args ...any) {
	timestamp := time.Now().Format("15:04:05")

	prefix := fmt.Sprintf("%s[WARN]%s", Yellow, Reset)

	fmt.Printf("%s %s %s\n", timestamp, prefix, fmt.Sprintf(message, args...))
}

func Error(message string, args ...any) {
	timestamp := time.Now().Format("15:04:05")

	prefix := fmt.Sprintf("%s[ERROR]%s", Red, Reset)

	fmt.Printf("%s %s %s\n", timestamp, prefix, fmt.Sprintf(message, args...))
}

func Debug(message string, args ...any) {
	timestamp := time.Now().Format("15:04:05")

	prefix := fmt.Sprintf("%s[DEBUG]%s", Purple, Reset)

	fmt.Printf("%s %s %s\n", timestamp, prefix, fmt.Sprintf(message, args...))
}

func Fatal(message string, args ...any) {
	timestamp := time.Now().Format("15:04:05")

	prefix := fmt.Sprintf("%s[FATAL]%s", Red, Reset)

	fmt.Printf("%s %s %s\n", timestamp, prefix, fmt.Sprintf(message, args...))
	os.Exit(1)
}
