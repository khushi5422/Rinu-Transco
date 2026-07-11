import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    console.log("API Key Exists:", !!process.env.RESEND_API_KEY);
    console.log("Contact Email:", process.env.CONTACT_EMAIL);

    const body = await req.json();

    const result = await resend.emails.send({
      from: "Rinu Transco <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      subject: "Test Email",
      html: "<h1>Hello from Resend</h1>",
    });

    console.log("RESULT:");
    console.dir(result, { depth: null });

    return Response.json(result);
  } catch (err) {
    console.error("ERROR:");
    console.error(err);

    return Response.json(err, { status: 500 });
  }
}