import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    function escapeHtml(value: string) {
        return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    }
    
    try {
      const body = await req.json();
  
      const { name, email, message } = body;

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeMessage = escapeHtml(message);
      
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "Doable Wellbeing <onboarding@resend.dev>",
      to: "vetka.adi@gmail.com",
      subject: `New Contact Form Message from ${name}`,
      replyTo: email,
        html: `
        <div style="margin:0;padding:0;background:#eceff5;font-family:Arial,Helvetica,sans-serif;color:#111111;">
            <div style="max-width:640px;margin:0 auto;padding:40px 20px;">
            <div style="background:#ffffff;border-radius:28px;padding:34px;border:1px solid #dfe3ea;box-shadow:0 18px 50px rgba(15,23,42,0.12);">
                
                <div style="display:inline-block;background:#f4f7ff;color:#4da3ff;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;border-radius:999px;padding:10px 16px;">
                Doable Wellbeing
                </div>

                <h1 style="margin:26px 0 10px;font-size:30px;line-height:1.2;color:#111111;">
                New contact message
                </h1>

                <p style="margin:0 0 28px;font-size:16px;line-height:1.7;color:#4b4d6b;">
                Someone submitted the contact form on the Doable Wellbeing website.
                </p>

                <div style="background:#f7f4ff;border-radius:22px;padding:22px;margin-bottom:18px;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#4da3ff;text-transform:uppercase;letter-spacing:1.5px;">
                    Name
                </p>
                <p style="margin:0;font-size:18px;font-weight:700;color:#111111;">
                    ${safeName}
                </p>
                </div>

                <div style="background:#fff4fb;border-radius:22px;padding:22px;margin-bottom:18px;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#ff5db8;text-transform:uppercase;letter-spacing:1.5px;">
                    Email
                </p>
                <p style="margin:0;font-size:18px;font-weight:700;color:#111111;">
                    ${safeEmail}
                </p>
                </div>

                <div style="background:#f4fbf6;border-radius:22px;padding:22px;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#34a853;text-transform:uppercase;letter-spacing:1.5px;">
                    Message
                </p>
                <p style="margin:0;font-size:17px;line-height:1.8;color:#4b4d6b;white-space:pre-line;">
                    ${safeMessage}
                </p>
                </div>

                <div style="margin-top:28px;padding-top:22px;border-top:1px solid #eeeeee;">
                <p style="margin:0;font-size:14px;line-height:1.7;color:#777;">
                    Reply directly to this email to respond to the sender.
                </p>
                </div>
            </div>
            </div>
        </div>`
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}