import { NextResponse } from "next/server";
import data from "@/public/data/mock-data.json";

export async function GET() {
  try {
    return NextResponse.json(data.initialRobotFleet);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Failed to load data" }, { status: 500 });
  }
}
