package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
)

// OCRImage handles the /ocr endpoint using the machine-installed tesseract binary.
func OCRImage(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		log.Printf("Error parsing OCR form: %v", err)
		sendJSONError(w, "Failed to parse form data", http.StatusBadRequest)
		return
	}

	file, handler, err := r.FormFile("image")
	if err != nil {
		log.Printf("Error getting OCR file: %v", err)
		sendJSONError(w, "No image file provided", http.StatusBadRequest)
		return
	}
	defer file.Close()

	ext := filepath.Ext(handler.Filename)
	if ext == "" {
		ext = ".jpg"
	}

	tmpFile, err := os.CreateTemp("", "ocr-*"+ext)
	if err != nil {
		log.Printf("Error creating temp OCR file: %v", err)
		sendJSONError(w, "Failed to prepare image file", http.StatusInternalServerError)
		return
	}
	defer os.Remove(tmpFile.Name())
	defer tmpFile.Close()

	if _, err := io.Copy(tmpFile, file); err != nil {
		log.Printf("Error saving OCR file: %v", err)
		sendJSONError(w, "Failed to save image file", http.StatusInternalServerError)
		return
	}

	if err := tmpFile.Close(); err != nil {
		log.Printf("Error closing OCR file: %v", err)
		sendJSONError(w, "Failed to prepare image file", http.StatusInternalServerError)
		return
	}

	text, err := extractTextWithTesseract(tmpFile.Name())
	if err != nil {
		log.Printf("Tesseract OCR failed: %v", err)
		sendJSONError(w, "Failed to extract text with Tesseract", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{
		"text": text,
	})
}

func extractTextWithTesseract(imagePath string) (string, error) {
	cmd := exec.Command("tesseract", imagePath, "stdout", "-l", "eng")
	output, err := cmd.CombinedOutput()
	if err != nil {
		return "", fmt.Errorf("%w: %s", err, string(output))
	}

	return string(output), nil
}
