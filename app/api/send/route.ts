import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// Initialize Resend with the environment variable
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;
        const data = await resend.emails.send({
            from: 'onboarding@resend.dev', // Change this once you verify your own domain
            to: "bhattacharyaindresh@gmail.com",
            subject: subject || 'New Message',
            html: `<b>from : ${email} <br> name: ${name}</b><hr><p>${message}</p>`
        });

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error("Failed to send email:", error);
        return NextResponse.json({ success: false, error }, { status: 500 });
    }
}