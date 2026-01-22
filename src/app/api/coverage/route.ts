import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";

export async function GET() {
  try {
    const coveragePath = join(process.cwd(), "coverage", "coverage-summary.json");
    const coverageData = await readFile(coveragePath, "utf-8");
    const coverage = JSON.parse(coverageData);
    
    return NextResponse.json(coverage);
  } catch {
    return NextResponse.json(
      { error: "Coverage data not found. Run 'npm run test:coverage' first." },
      { status: 404 }
    );
  }
}
