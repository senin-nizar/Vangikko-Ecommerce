import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOtpEmail = async (to, otp) => {
  const otpString = String(otp);

  // Split the OTP into individual styled digit boxes
  const otpBoxes = otpString
    .split("")
    .map(
      (digit) => `
        <td style="width:42px;height:48px;text-align:center;vertical-align:middle;border:1.5px solid #86efac;border-radius:10px;background:#f9fafb;font-size:24px;font-weight:700;color:#111827;">
          ${digit}
        </td>
      `
    )
    .join("");

  const { error } = await resend.emails.send({
    from: "Vaangikko <onboarding@resend.dev>", // test sender, no domain needed
    to,
    subject: `${otpString} is your Vangikko! login code`,
    text: `Your Vangikko! One-Time Password (OTP) is ${otpString}. It is valid for 5 minutes.`,
    html: `
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap" rel="stylesheet" />
        </head>
        <body style="margin:0;padding:24px;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5e7eb;">
                  
                  <!-- Text Header -->
                  <tr>
                    <td align="center" style="padding:28px 24px 20px;background:#f0fdf4;">
                      <h2 style="margin:0;font-family:'Poppins',Arial,Helvetica,sans-serif;font-size:32px;font-weight:700;letter-spacing:-0.5px;color:#16a34a;">
                        VANGIKKO!
                      </h2>
                    </td>
                  </tr>

                  <!-- Gradient Accent Divider -->
                  <tr>
                    <td style="padding:0;">
                      <div style="height:3px;background:linear-gradient(90deg,#4ade80,#eab308);"></div>
                    </td>
                  </tr>

                  <!-- Body Content -->
                  <tr>
                    <td align="center" style="padding:36px 28px 28px;">
                      <h1 style="margin:0 0 6px;font-size:22px;line-height:1.3;color:#111827;">
                        Here is your One Time Password
                      </h1>
                      <p style="margin:0 0 22px;font-size:15px;color:#4b5563;">
                        for logging in to Vangikko!
                      </p>

                      <!-- OTP Digit Boxes -->
                      <table role="presentation" cellspacing="8" cellpadding="0" border="0" align="center">
                        <tr>
                          ${otpBoxes}
                        </tr>
                      </table>

                      <p style="margin:14px 0 24px;font-size:13px;font-weight:600;color:#dc2626;">
                        Valid for 05 mins
                      </p>

                      <p style="margin:0 0 4px;font-size:13px;color:#4b5563;">
                        Having trouble logging in?
                      </p>
                      <p style="margin:0;font-size:13px;color:#4b5563;">
                        Please
                        <a href="mailto:support@vaangikko.com" style="color:#111827;font-weight:600;text-decoration:underline;">
                          Contact Vangikko! Support
                        </a>
                        for assistance
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding:16px 24px;background:#f3f4f6;font-size:12px;line-height:1.5;color:#6b7280;">
                      © ${new Date().getFullYear()} Vangikko! All rights reserved.<br />
                      This is an automated verification email. Please do not reply.
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });

  if (error) throw new Error(error.message);
};

export default sendOtpEmail;