import { NextRequest, NextResponse } from "next/server";
import { createWorker } from "tesseract.js";
import path from "path";
import os from "os";

export async function POST(request: NextRequest) {
  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
  try {
    const formData = await request.formData();
    const file = (formData.get("image") || formData.get("File")) as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Resolve the worker script and WASM paths explicitly so Next.js doesn't
    // try to serve them from the .next/ build directory (which causes MODULE_NOT_FOUND).
    const workerPath = path.join(
      process.cwd(),
      "node_modules",
      "tesseract.js",
      "src",
      "worker-script",
      "node",
      "index.js"
    );
    const cachePath = path.join(os.tmpdir(), "tesseract-cache");

    worker = await createWorker("eng", 1, {
      workerPath,
      cachePath,
      // Suppress verbose Tesseract logger output in server logs
      logger: () => {},
    });

    const { data } = await worker.recognize(buffer);
    const text = data.text || "";

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("OCR API Route error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to extract text with Tesseract" },
      { status: 500 }
    );
  } finally {
    if (worker) await worker.terminate();
  }
}
