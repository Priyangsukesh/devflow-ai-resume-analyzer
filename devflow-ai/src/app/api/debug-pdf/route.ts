import { NextResponse } from "next/server";
import * as pdfParse from "pdf-parse";

export async function GET() {
  return NextResponse.json({
    exports: Object.keys(pdfParse),
  });
}