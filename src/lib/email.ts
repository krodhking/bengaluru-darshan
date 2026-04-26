import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

interface BookingEmailData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingType: 'cab' | 'hotel' | 'package';
  details: Record<string, string>;
  totalAmount?: number;
}

export async function sendBookingNotification(data: BookingEmailData) {
  const detailRows = Object.entries(data.details)
    .map(([k, v]) => `<tr><td style="padding:8px;color:#666">${k}</td><td style="padding:8px;font-weight:600">${v}</td></tr>`)
    .join('');

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#e85d04;padding:20px;border-radius:12px 12px 0 0">
        <h2 style="color:white;margin:0">New ${data.bookingType} Booking!</h2>
      </div>
      <div style="border:1px solid #eee;padding:20px;border-radius:0 0 12px 12px">
        <p><strong>${data.customerName}</strong> submitted a ${data.bookingType} booking.</p>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px;color:#666">Name</td><td style="padding:8px;font-weight:600">${data.customerName}</td></tr>
          <tr><td style="padding:8px;color:#666">Email</td><td style="padding:8px;font-weight:600">${data.customerEmail}</td></tr>
          <tr><td style="padding:8px;color:#666">Phone</td><td style="padding:8px;font-weight:600">${data.customerPhone}</td></tr>
          ${detailRows}
          ${data.totalAmount ? `<tr><td style="padding:8px;color:#666">Amount</td><td style="padding:8px;font-weight:600;color:#e85d04">₹${data.totalAmount.toLocaleString('en-IN')}</td></tr>` : ''}
        </table>
      </div>
    </div>`;

  // Send to owner
  await transporter.sendMail({
    from: `"Bengaluru Darshan" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER!,
    subject: `New ${data.bookingType} booking from ${data.customerName}`,
    html,
  });

  // Send confirmation to customer
  const customerHtml = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#e85d04;padding:20px;border-radius:12px 12px 0 0">
        <h2 style="color:white;margin:0">Booking Received!</h2>
      </div>
      <div style="border:1px solid #eee;padding:20px;border-radius:0 0 12px 12px">
        <p>Hi <strong>${data.customerName}</strong>,</p>
        <p>Thank you for your ${data.bookingType} booking with Bengaluru Darshan. We've received your inquiry and will get back to you within 30 minutes.</p>
        <table style="width:100%;border-collapse:collapse">
          ${detailRows}
          ${data.totalAmount ? `<tr><td style="padding:8px;color:#666">Estimated Amount</td><td style="padding:8px;font-weight:600;color:#e85d04">₹${data.totalAmount.toLocaleString('en-IN')}</td></tr>` : ''}
        </table>
        <p style="margin-top:20px;color:#666">If you have any questions, reply to this email or call us directly.</p>
        <p style="color:#666">– Team Bengaluru Darshan</p>
      </div>
    </div>`;

  if (data.customerEmail) {
    await transporter.sendMail({
      from: `"Bengaluru Darshan" <${process.env.GMAIL_USER}>`,
      to: data.customerEmail,
      subject: `Booking Confirmation | Bengaluru Darshan`,
      html: customerHtml,
    });
  }
}
