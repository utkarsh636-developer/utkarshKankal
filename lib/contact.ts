export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 3000,
  maxBodyBytes: 16 * 1024,
} as const;

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export interface ValidatedContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ValidatedContactData, string>>;

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactData }
  | {
      ok: false;
      status: 400;
      error: string;
      fieldErrors?: ContactFieldErrors;
      isHoneypot?: boolean;
    };

/** Strip newlines and ASCII control chars from single-line header/field inputs. */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\r\n\0-\x1F\x7F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Normalize line endings and strip null/control bytes while keeping paragraph breaks. */
export function sanitizeMessage(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\0-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

/** Escape HTML special characters before interpolating user data into email HTML. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Validate and sanitize raw request JSON for the contact API endpoint. */
export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      status: 400,
      error: "Invalid request payload.",
    };
  }

  const record = raw as Record<string, unknown>;

  // Honeypot field: real users never see or populate this hidden trap field.
  if (typeof record.hp_field === "string" && record.hp_field.trim().length > 0) {
    return {
      ok: false,
      status: 400,
      error: "Submission rejected.",
      isHoneypot: true,
    };
  }

  const rawName = typeof record.name === "string" ? sanitizeSingleLine(record.name) : "";
  const rawEmail = typeof record.email === "string" ? sanitizeSingleLine(record.email) : "";
  const rawSubject = typeof record.subject === "string" ? sanitizeSingleLine(record.subject) : "";
  const rawMessage = typeof record.message === "string" ? sanitizeMessage(record.message) : "";

  const fieldErrors: ContactFieldErrors = {};

  if (!rawName) {
    fieldErrors.name = "Please enter your name.";
  } else if (rawName.length > CONTACT_LIMITS.nameMax) {
    fieldErrors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`;
  }

  if (!rawEmail) {
    fieldErrors.email = "Please enter your email address.";
  } else if (
    rawEmail.length > CONTACT_LIMITS.emailMax ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!rawSubject) {
    fieldErrors.subject = "Please enter a subject.";
  } else if (rawSubject.length > CONTACT_LIMITS.subjectMax) {
    fieldErrors.subject = `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`;
  }

  if (!rawMessage) {
    fieldErrors.message = "Please write a message before sending.";
  } else if (rawMessage.length < CONTACT_LIMITS.messageMin) {
    fieldErrors.message = `Please include at least ${CONTACT_LIMITS.messageMin} characters in your message.`;
  } else if (rawMessage.length > CONTACT_LIMITS.messageMax) {
    fieldErrors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      status: 400,
      error: "Please review the highlighted fields before transmitting.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name: rawName,
      email: rawEmail,
      subject: rawSubject,
      message: rawMessage,
    },
  };
}

/** Build safe HTML and plain-text email bodies for Resend delivery. */
export function buildContactEmail(
  data: ValidatedContactData,
  submittedAt: Date = new Date()
): { subject: string; html: string; text: string } {
  const istFormatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(submittedAt);

  const submittedDisplay = `${istFormatted} IST (${submittedAt.toISOString()})`;

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessageHtml = escapeHtml(data.message).replace(/\n/g, "<br />");
  const safeTimestamp = escapeHtml(submittedDisplay);

  const emailSubject = `[Portfolio Dispatch] ${data.subject}`;

  const text = [
    "NEW DISPATCH — PORTFOLIO CONTACT",
    "========================================",
    `Name:      ${data.name}`,
    `Email:     ${data.email}`,
    `Subject:   ${data.subject}`,
    `Submitted: ${submittedDisplay}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#17100D;color:#F0E2C5;font-family:Inter,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#1E1510;border:1px solid #C6A16A;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid rgba(198,161,106,0.3);">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C6A16A;">
            CHAPTER V / THE CORRESPONDENCE
          </p>
          <h1 style="margin:0;font-size:22px;letter-spacing:1px;color:#F0E2C5;">
            NEW DISPATCH
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">
            <tr>
              <td style="padding:4px 0;color:#C6A16A;width:110px;vertical-align:top;"><strong>Name:</strong></td>
              <td style="padding:4px 0;color:#F0E2C5;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#C6A16A;vertical-align:top;"><strong>Email:</strong></td>
              <td style="padding:4px 0;color:#F0E2C5;"><a href="mailto:${safeEmail}" style="color:#DEC08A;text-decoration:underline;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#C6A16A;vertical-align:top;"><strong>Subject:</strong></td>
              <td style="padding:4px 0;color:#F0E2C5;">${safeSubject}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#C6A16A;vertical-align:top;"><strong>Submitted:</strong></td>
              <td style="padding:4px 0;color:#C5B69D;">${safeTimestamp}</td>
            </tr>
          </table>
          <div style="margin:20px 0;height:1px;background-color:rgba(198,161,106,0.28);"></div>
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#C6A16A;">
            Message
          </p>
          <div style="padding:14px 16px;background-color:#140D0A;border:1px solid rgba(198,161,106,0.22);color:#F0E2C5;font-size:14px;line-height:1.65;">
            ${safeMessageHtml}
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { subject: emailSubject, html, text };
}
