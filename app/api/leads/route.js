import { NextResponse } from "next/server";

const submittedLeads = [];

export async function POST(request) {
  const body = await request.json();
  const { name, email, company, phone } = body;

  if (!name || !email || !company || !phone) {
    return NextResponse.json(
      { message: "All fields are required." },
      { status: 400 },
    );
  }

  const lead = {
    id: `lead_${Date.now()}`,
    name,
    email,
    company,
    phone,
    createdAt: new Date().toISOString(),
  };

  submittedLeads.push(lead);

  return NextResponse.json(
    {
      message: "Lead captured successfully.",
      lead,
      count: submittedLeads.length,
    },
    { status: 201 },
  );
}
