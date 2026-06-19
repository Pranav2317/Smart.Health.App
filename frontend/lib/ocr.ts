import Tesseract from "tesseract.js";

export const extractText = async (imageFile: File | Blob | string): Promise<string> => {
  const {
    data: { text },
  } = await Tesseract.recognize(imageFile, "eng", {
    logger: (m) => console.log(m),
  });

  return text;
};
