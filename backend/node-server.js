const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const Tesseract = require("tesseract.js");

const PORT = process.env.PORT || 5050;
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

const nutrientPatterns = {
  Calories: /calories\s+(\d+)/,
  "Total Fat": /total\s+fat\s+(\d+)g/,
  "Saturated Fat": /saturated\s+fat\s+(\d+)g/,
  "Trans Fat": /trans\s+fat\s+(\d+)g/,
  "Polyunsaturated Fat": /polyunsaturated\s+fat\s+(\d+\.?\d*)g/,
  "Monounsaturated Fat": /monounsaturated\s+fat\s+(\d+\.?\d*)g/,
  Cholesterol: /cholesterol\s+(\d+)mg/,
  Sodium: /sodium\s+(\d+)mg/,
  Potassium: /potassium\s+(\d+)mg/,
  "Total Carbohydrate": /total\s+carbohydrate\s+(\d+)g/,
  "Dietary Fiber": /dietary\s+fiber\s+(\d+)g/,
  Sugars: /sugars\s+(\d+)g/,
  Protein: /protein\s+(\d+)g/,
  "Vitamin A": /vitamin\s+a\s+(\d*)/,
  "Vitamin C": /vitamin\s+c\s+(\d*)/,
  Calcium: /calcium\s+(\d+)mg/,
  Iron: /iron\s+(\d+)mg/,
  "Vitamin D": /vitamin\s+d\s+(\d*)/,
  Thiamin: /thiamin\s+(\d*)/,
  Riboflavin: /riboflavin\s+(\d*)/,
  Niacin: /niacin\s+(\d*)/,
  "Vitamin B6": /vitamin\s+b6\s+(\d*)/,
  "Folic Acid": /folic\s+acid\s+(\d*)/,
  "Vitamin B12": /vitamin\s+b12\s+(\d*)/,
  "Pantothenic Acid": /pantothenic\s+acid\s+(\d*)/,
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
}

function sendJSON(res, status, body) {
  setCors(res);
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_UPLOAD_BYTES) {
        reject(new Error("Upload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function getBoundary(contentType) {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || "");
  return match ? match[1] || match[2] : "";
}

function parseMultipartFile(body, boundary, expectedFieldNames) {
  const delimiter = Buffer.from(`--${boundary}`);
  let cursor = body.indexOf(delimiter);

  while (cursor !== -1) {
    const next = body.indexOf(delimiter, cursor + delimiter.length);
    if (next === -1) break;

    let part = body.subarray(cursor + delimiter.length, next);
    if (part.subarray(0, 2).toString() === "\r\n") {
      part = part.subarray(2);
    }
    if (part.subarray(part.length - 2).toString() === "\r\n") {
      part = part.subarray(0, part.length - 2);
    }

    const headerEnd = part.indexOf(Buffer.from("\r\n\r\n"));
    if (headerEnd !== -1) {
      const headers = part.subarray(0, headerEnd).toString("utf8");
      const content = part.subarray(headerEnd + 4);
      const nameMatch = /name="([^"]+)"/i.exec(headers);
      const filenameMatch = /filename="([^"]*)"/i.exec(headers);
      const fieldName = nameMatch ? nameMatch[1] : "";

      if (filenameMatch && expectedFieldNames.includes(fieldName)) {
        return {
          filename: filenameMatch[1] || "upload.jpg",
          content,
        };
      }
    }

    cursor = next;
  }

  return null;
}

function cleanText(text) {
  return text
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .replace(/[^\x00-\x7F]+/g, "")
    .replace(/[^a-z0-9%.,() ]+/g, "");
}

function parseNutritionFacts(text) {
  const cleanedText = cleanText(text);
  const data = {};

  for (const [nutrient, pattern] of Object.entries(nutrientPatterns)) {
    const match = cleanedText.match(pattern);
    if (match && match[1] !== "") {
      data[nutrient] = match[1];
    }
  }

  const percentages = [...cleanedText.matchAll(/(\d+)%/g)];
  if (percentages.length >= 2) {
    data["Daily Value"] = {
      "Total Fat %": Number(percentages[0][1]),
      "Total Carbohydrate %": Number(percentages[1][1]),
    };
  }

  return data;
}

async function recognizeImage(filePath) {
  const result = await Tesseract.recognize(filePath, "eng", {
    cachePath: path.join(__dirname, ".tesseract-cache"),
  });

  return result.data.text || "";
}

async function handleImageRequest(req, res, mode) {
  const boundary = getBoundary(req.headers["content-type"]);
  if (!boundary) {
    sendJSON(res, 400, { error: "Expected multipart/form-data upload" });
    return;
  }

  const body = await readRequestBody(req);
  const upload = parseMultipartFile(body, boundary, mode === "ocr" ? ["image", "File"] : ["File", "image"]);
  if (!upload) {
    sendJSON(res, 400, { error: "No image file provided" });
    return;
  }

  const ext = path.extname(upload.filename) || ".jpg";
  const tempPath = path.join(os.tmpdir(), `smart-health-${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`);

  try {
    fs.writeFileSync(tempPath, upload.content);
    const text = await recognizeImage(tempPath);

    if (mode === "ocr") {
      sendJSON(res, 200, { text });
      return;
    }

    sendJSON(res, 200, parseNutritionFacts(text));
  } finally {
    fs.rmSync(tempPath, { force: true });
  }
}

const server = http.createServer(async (req, res) => {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("OK");
      return;
    }

    if (req.method === "POST" && req.url === "/ocr") {
      await handleImageRequest(req, res, "ocr");
      return;
    }

    if (req.method === "POST" && req.url === "/process-image") {
      await handleImageRequest(req, res, "process");
      return;
    }

    sendJSON(res, 404, { error: "Not found" });
  } catch (err) {
    console.error(err);
    sendJSON(res, 500, { error: err.message || "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Node OCR backend listening on http://localhost:${PORT}`);
});
