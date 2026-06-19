# Smart Health App - Go Backend

A Go backend service that extracts nutrition facts from food-label images using Tesseract OCR.

## Prerequisites

- Go 1.21 or later
- Tesseract installed on the server and available on `PATH`

Install Tesseract:

```bash
# Ubuntu/Debian
sudo apt-get install tesseract-ocr

# macOS
brew install tesseract
```

On Windows, install Tesseract from UB Mannheim and add the install folder to `PATH`.

## Setup

1. Install dependencies:

   ```bash
   go mod tidy
   ```

2. Run the server:

   ```bash
   go run main.go
   ```

The server starts on port `5000` by default. Set `PORT` to use a different port.

## API Endpoints

### POST /process-image

Extracts nutrition facts from an uploaded image.

Request:

- Content-Type: `multipart/form-data`
- Body: form field `File` containing the image file

Response:

```json
{
  "Calories": "200",
  "Total Fat": "8",
  "Protein": "5",
  "Total Carbohydrate": "24"
}
```

### POST /ocr

Extracts raw OCR text from an uploaded image.

Request:

- Content-Type: `multipart/form-data`
- Body: form field `image` containing the image file

Response:

```json
{
  "text": "Nutrition Facts..."
}
```

### GET /health

Health check endpoint.

## Environment Variables

- `PORT` - Server port, default `5000`

## Project Structure

```text
backend/
├── main.go
├── go.mod
├── handlers/
│   ├── image.go
│   └── ocr.go
└── utils/
    └── nutrition.go
```

## Building for Production

```bash
go build -o server main.go
./server
```
