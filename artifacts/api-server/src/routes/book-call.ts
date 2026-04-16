import { Router, type IRouter } from "express";
import { ReplitConnectors } from "@replit/connectors-sdk";

const router: IRouter = Router();
const connectors = new ReplitConnectors();

interface BookCallBody {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  callDate?: string;
  callStart?: string;
  callEnd?: string;
  reason?: string;
}

function toRfc3339(date: string, time: string): string {
  return `${date}T${time}:00`;
}

router.post("/book-call", async (req, res) => {
  const body = (req.body ?? {}) as BookCallBody;
  const { name, phone, email, projectType, callDate, callStart, callEnd, reason } = body;

  if (!name || !phone || !email || !projectType || !callDate || !callStart || !callEnd || !reason) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const summary = `Call with ${name} (${projectType})`;
  const description =
    `New call appointment request from the website:\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email}\n` +
    `Project Type: ${projectType}\n\n` +
    `Best Time to Call Between: ${callStart} - ${callEnd}\n\n` +
    `Reason for Call:\n${reason}\n`;

  const event = {
    summary,
    description,
    start: { dateTime: toRfc3339(callDate, callStart), timeZone: "America/New_York" },
    end: { dateTime: toRfc3339(callDate, callEnd), timeZone: "America/New_York" },
    attendees: [{ email }],
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 60 },
        { method: "popup", minutes: 15 },
      ],
    },
  };

  try {
    const response = await connectors.proxy(
      "google-calendar",
      "/calendar/v3/calendars/primary/events?sendUpdates=all",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event),
      },
    );

    const rawText = await response.text();
    req.log.info(
      { status: response.status, contentType: response.headers.get("content-type"), bodyPreview: rawText.slice(0, 500) },
      "Google Calendar proxy response",
    );

    let data: Record<string, unknown> = {};
    try {
      data = JSON.parse(rawText);
    } catch {
      data = { raw: rawText.slice(0, 500) };
    }

    if (!response.ok) {
      req.log.error({ status: response.status, data }, "Google Calendar event creation failed");
      return res.status(502).json({
        error: "Calendar event creation failed",
        details: data,
      });
    }

    return res.json({
      success: true,
      eventId: data.id,
      htmlLink: data.htmlLink,
    });
  } catch (err) {
    req.log.error({ err }, "Error creating calendar event");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
