package handlers

import (
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"

	"smart-health-app/utils"
)

// ProcessImage handles the /process-image endpoint.
func ProcessImage(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		log.Printf("Error parsing form: %v", err)
		sendJSONError(w, "Failed to parse form data", http.StatusBadRequest)
		return
	}

	file, handler, err := r.FormFile("File")
	if err != nil {
		log.Printf("Error getting file: %v", err)
		sendJSONError(w, "No image file provided", http.StatusBadRequest)
		return
	}
	defer file.Close()

	log.Printf("Received image: %s", handler.Filename)

	ext := filepath.Ext(handler.Filename)
	if ext == "" {
		ext = ".jpg"
	}

	tmpFile, err := os.CreateTemp("", "process-image-*"+ext)
	if err != nil {
		log.Printf("Error creating temp image file: %v", err)
		sendJSONError(w, "Failed to prepare image file", http.StatusInternalServerError)
		return
	}
	defer os.Remove(tmpFile.Name())
	defer tmpFile.Close()

	if _, err := io.Copy(tmpFile, file); err != nil {
		log.Printf("Error saving image file: %v", err)
		sendJSONError(w, "Failed to save image file", http.StatusInternalServerError)
		return
	}

	if err := tmpFile.Close(); err != nil {
		log.Printf("Error closing temp image file: %v", err)
		sendJSONError(w, "Failed to prepare image file", http.StatusInternalServerError)
		return
	}

	extractedText, err := extractTextWithTesseract(tmpFile.Name())
	if err != nil {
		log.Printf("Error extracting text: %v", err)
		sendJSONError(w, "Failed to process image", http.StatusInternalServerError)
		return
	}

	parsedData := utils.ParseNutritionFacts(extractedText)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(parsedData)
}

// sendJSONError sends an error response in JSON format.
func sendJSONError(w http.ResponseWriter, message string, statusCode int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(statusCode)
	json.NewEncoder(w).Encode(map[string]string{"error": message})
}
