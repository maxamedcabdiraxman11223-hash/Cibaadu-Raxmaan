import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("students")
    .select("*, classes(name)")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { full_name, parent_phone, class_id, monthly_fee } = body;

    if (!full_name || !parent_phone) {
      return NextResponse.json({ error: "Magaca ardayga iyo telefoonka waalidka waa qasab." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("students")
      .insert([{ full_name, parent_phone, class_id: class_id || null, monthly_fee: Number(monthly_fee) || 0, fee_status: "Unpaid" }])
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data[0], { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, fee_status } = body;

    const { data, error } = await supabase.from("students").update({ fee_status }).eq("id", id).select();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data[0]);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID lama helin" }, { status: 400 });

    const { error } = await supabase.from("students").delete().eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
