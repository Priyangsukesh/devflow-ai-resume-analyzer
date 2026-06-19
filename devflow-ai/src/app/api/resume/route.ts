import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import { analyzeResume } from "@/lib/resumeAnalyzer";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("resume");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const parser = new PDFParse({
      data: buffer,
    });

    const extracted = await parser.getText();

    console.log("EXTRACTED TEXT:");
    console.log(extracted.text.slice(0, 500));

    const result = analyzeResume(extracted.text);

    return NextResponse.json(result);

  } catch (error) {
  console.error("FULL ERROR:");
  console.error(error);

  return NextResponse.json(
    {
      error: String(error),
    },
    {
      status: 500,
    }
  );
}
}