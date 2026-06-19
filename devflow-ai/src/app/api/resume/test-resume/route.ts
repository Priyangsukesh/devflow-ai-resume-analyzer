import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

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

    const parser = new PDFParse({ data: buffer });

    const result = await parser.getText();

    return NextResponse.json({
      text: result.text,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "PDF extraction failed" },
      { status: 500 }
    );
  }
}