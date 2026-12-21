import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const { name, email, message } = body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json({ success: false, message: 'Invalid form data' }, { status: 400 });
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl) {
      throw new Error('Google Script URL is missing');
    }

    // Convert JSON to FormData for Google Apps Script
    const formData = new FormData();

    formData.append('name', name.trim());
    formData.append('email', email.trim());
    formData.append('message', message.trim());

    const response = await fetch(scriptUrl, {
      method: 'POST',
      body: formData,
      redirect: 'follow',
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to submit to Google Sheets');
    }

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
    });
  } catch (error) {
    console.error('Contact API error:', error);

    return NextResponse.json(
      { success: false, message: 'Failed to send message' },
      { status: 500 },
    );
  }
}
