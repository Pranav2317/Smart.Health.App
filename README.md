# CalQulate - Smart Health App

An AI-powered nutrition assistant that analyzes food-label images. Upload a nutrition label and get a structured breakdown of calories, fats, sugars, vitamins, and other key nutrients.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Go](https://img.shields.io/badge/Go-1.21-00ADD8?logo=go)
![Tesseract](https://img.shields.io/badge/OCR-Tesseract-5A5A5A)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-06B6D4?logo=tailwindcss)

## Features

- Instant label analysis from an uploaded image
- Nutritional breakdown for calories, fat, sugar, protein, vitamins, and more
- Privacy-first processing with no stored uploads
- AI-powered dietary insights through Groq

## Tech Stack

### Frontend

- Next.js 15
- TypeScript
- Tailwind CSS
- Vercel

### Backend

- Go 1.21
- Tesseract OCR
- Render

## Project Structure

```text
Smart.Health.App/
├── frontend/
│   ├── app/
│   ├── components/
│   └── lib/
├── backend/
│   ├── main.go
│   ├── Dockerfile
│   ├── handlers/
│   └── utils/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Go 1.21+
- Tesseract installed locally and available on `PATH`

Install Tesseract:

```bash
# Ubuntu/Debian
sudo apt-get install tesseract-ocr

# macOS
brew install tesseract
```

On Windows, install Tesseract from UB Mannheim and add the install folder to `PATH`.

### Backend Setup

```bash
cd backend
go mod tidy
go run main.go
```

The backend starts at `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Create a frontend `.env` file as needed:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/process-image
NEXT_PUBLIC_OCR_API_URL=http://localhost:5000/ocr

# Server-only: powers app/api/insights, never exposed to the browser
GROQ_API_KEY=your_groq_api_key
```

The frontend starts at `http://localhost:3000`.

## API Endpoints

### POST /process-image

Extracts nutrition facts from an uploaded food-label image.

- Content-Type: `multipart/form-data`
- Body: form field `File` containing the image

### POST /ocr

Extracts raw text from an uploaded image.

- Content-Type: `multipart/form-data`
- Body: form field `image` containing the image

### GET /health

Health check endpoint for monitoring.

## Deployment

### Backend (Render)

The backend includes a `Dockerfile` that installs Tesseract inside the runtime image. Use the provided `backend/render.yaml` or create a Render Docker web service from the `backend` folder.

### Frontend (Vercel)

Import the `frontend` folder on Vercel and set:

- `NEXT_PUBLIC_API_URL` - your Render backend `/process-image` URL
- `NEXT_PUBLIC_OCR_API_URL` - your Render backend `/ocr` URL
- `GROQ_API_KEY` - your Groq API key (server-only, do not prefix with `NEXT_PUBLIC_`)

## How It Works

1. User uploads a food nutrition label.
2. Backend runs Tesseract OCR on the image.
3. Backend parses the extracted text into nutrition fields.
4. Frontend displays the structured nutrition data.
5. Groq AI provides dietary recommendations.

## License

MIT License.
