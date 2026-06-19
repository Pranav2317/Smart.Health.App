FROM golang:1.21-bookworm AS builder

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN go build -o server main.go

FROM debian:bookworm-slim

RUN apt-get update \
	&& apt-get install -y --no-install-recommends ca-certificates tesseract-ocr \
	&& rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY --from=builder /app/server ./server

ENV PORT=10000
EXPOSE 10000

CMD ["./server"]
