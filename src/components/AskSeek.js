import React, { useEffect, useRef, useState } from "react";
import { search_kb } from "../lib/kb";
import { generateICS } from "../lib/ics";
import { StaticImage } from "gatsby-plugin-image";

const MEETING_TITLE =
  process.env.GATSBY_MEETING_TITLE || "Seek Marketing Partners Consultation";
const MEETING_DESCRIPTION =
  process.env.GATSBY_MEETING_DESCRIPTION || "30-min marketing consultation";
const MEETING_ORGANIZER =
  process.env.GATSBY_MEETING_ORGANIZER || "Seek Marketing Partners";
const DEFAULT_TIMEZONE = process.env.GATSBY_MEETING_TIMEZONE || "Europe/London";

export default function AskSeek() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [leadFields, setLeadFields] = useState({
    name: "",
    email: "",
    company: "",
    notes: "",
  });
  const [slotFlowActive, setSlotFlowActive] = useState(false);
  const [slots, setSlots] = useState({ loading: false, items: [], error: "" });
  const [slotsVisible, setSlotsVisible] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingStatus, setBookingStatus] = useState("idle");
  const [bookingError, setBookingError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [emailStatus, setEmailStatus] = useState("idle");
  const [dotCount, setDotCount] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!loading) {
      setDotCount(0);
      return;
    }
    const id = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 3);
    }, 350);
    return () => clearInterval(id);
  }, [loading]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleOpen = () => {
      setOpen(true);
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 0);
    };
    window.addEventListener("askseek:open", handleOpen);
    return () => window.removeEventListener("askseek:open", handleOpen);
  }, []);

  async function askLLM(userMessage) {
    setLoading(true);
    try {
      const kb_hits = await search_kb(userMessage, 5);
      const res = await fetch("/.netlify/functions/ask-seek-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_message: userMessage,
          kb_hits,
          lead_fields: leadFields,
        }),
      });

      let json = {};
      try {
        json = await res.json();
      } catch (e) {
        json = {};
      }

      const text = json.display_text || "Sorry—no answer available.";
      setMessages((m) => [...m, { role: "assistant", text }]);
      if (json.lead_fields) {
        mergeLeadFields(json.lead_fields);
      }
      const action =
        typeof json.action_suggestion === "string"
          ? json.action_suggestion.toLowerCase()
          : "";
      const intent =
        typeof json.booking_intent === "string"
          ? json.booking_intent.toLowerCase()
          : json.booking_intent === true
          ? "book_call"
          : "";
      if (action === "book_call" || intent === "book_call") {
        triggerSlotFlow();
      }
    } catch (_) {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Sorry—something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function mergeLeadFields(nextFields) {
    setLeadFields((prev) => {
      const next = { ...prev };
      Object.entries(nextFields || {}).forEach(([key, value]) => {
        if (value) next[key] = value;
      });
      return next;
    });
  }

  function triggerSlotFlow() {
    setSlotFlowActive(true);
    setSlotsVisible(true);
    setConfirmation(null);
    setEmailStatus("idle");
    setBookingError("");
    setSelectedSlot(null);
    if (!slots.items.length) {
      loadSlots();
    }
  }

  async function loadSlots() {
    setSlots((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const res = await fetch("/.netlify/functions/get-meeting-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(json.error || "Unable to load slots");
      }
      setSlots({ loading: false, items: json.slots || [], error: "" });
    } catch (err) {
      setSlots({
        loading: false,
        items: [],
        error: err.message || "Unable to load slots",
      });
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    askLLM(q);
  }

  function handleFieldChange(field, value) {
    setLeadFields((prev) => ({ ...prev, [field]: value }));
  }

  async function handleBook(e) {
    e.preventDefault();
    if (!selectedSlot) {
      setBookingError("Select a time slot to continue.");
      return;
    }
    if (!leadFields.name || !leadFields.email) {
      setBookingError("Name and email are required.");
      return;
    }
    setBookingStatus("submitting");
    setBookingError("");
    try {
      const res = await fetch("/.netlify/functions/book-meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadFields.name,
          email: leadFields.email,
          company: leadFields.company,
          notes: leadFields.notes,
          startISO: selectedSlot.startISO,
          endISO: selectedSlot.endISO,
        }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(json.error || "Unable to book meeting");
      }
      const confirmationPayload = {
        ...json,
        name: leadFields.name,
        email: leadFields.email,
        company: leadFields.company,
        notes: leadFields.notes,
      };
      setConfirmation(confirmationPayload);
      setSlotFlowActive(false);
      setSlotsVisible(false);
      setSelectedSlot(null);
      track("askseek_booking_confirm", {
        startISO: json.startISO,
        endISO: json.endISO,
        email: leadFields.email,
      });
      await sendConfirmationEmail(confirmationPayload);
    } catch (err) {
      setBookingError(err.message || "Unable to book meeting.");
    } finally {
      setBookingStatus("idle");
    }
  }

  async function sendConfirmationEmail(payload) {
    setEmailStatus("sending");
    try {
      const res = await fetch("/.netlify/functions/sendMeetingEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          startISO: payload.startISO,
          endISO: payload.endISO,
          joinUrl: payload.joinUrl,
        }),
      });
      const text = await res.text();
      if (!res.ok) {
        throw new Error(text || "graph_error");
      }
      if (text) {
        const json = JSON.parse(text);
        if (json.error) throw new Error(json.error);
      }
      setEmailStatus("sent");
      track("askseek_booking_email_sent", {
        email: payload.email,
        startISO: payload.startISO,
      });
    } catch (err) {
      console.warn("Email error", err);
      setEmailStatus("error");
    }
  }

  function handleDownloadICS() {
    if (typeof window === "undefined" || !confirmation) return;
    const ics = generateICS({
      title: MEETING_TITLE,
      description: MEETING_DESCRIPTION,
      startISO: confirmation.startISO,
      endISO: confirmation.endISO,
      location: "Online",
      organizer: MEETING_ORGANIZER,
      url: confirmation.joinUrl,
    });
    const blob = new Blob([ics], { type: "text/calendar" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = "SeekSocial-Meeting.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
    track("askseek_booking_ics_download", { startISO: confirmation.startISO });
  }

  function prefillProjectDetails() {
    setInput("Here are more project details: ");
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 10);
  }

  function renderIntroMessage() {
    if (messages.length !== 0) return null;
    const highlights = [
      "Telling you about our services & how they can help you.",
      "Clarifying pricing, timelines and project deliverables.",
      "Helping you brief our team on your project.",
      "Sharing success stories that are relevant to you.",
      "Booking a meeting or consultation with our experts.",
    ];
    return (
      <div style={cardStyle}>
        <div className="text-black" style={{ fontWeight: 600 }}>
          Welcome to Ask Seek
        </div>
        <p style={{ fontSize: 13, color: "#475467", margin: "6px 0 4px" }}>
        It's my mission to get you to the information or support that you're looking for on our site. Whether that's:
        </p>
        <ul style={introListStyle}>
          {highlights.map((text) => (
            <li key={text} className="list-disc">{text}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            triggerSlotFlow();
            track("askseek_booking_intro_click");
          }}
          style={{
            ...primaryButtonStyle,
            width: "100%",
            marginTop: 8,
            border: "none",
          }}
        >
          Book a meeting
        </button>
        <p style={{ fontSize: 12, color: "#475467", marginTop: 8 }}>
        Anything else - just tell me what you're looking for and I'll pass our relevant resources to you!
        </p>
      </div>
    );
  }

  function renderSlotPicker() {
    if (!slotFlowActive) return null;
    return (
      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div>
            <div className="text-black" style={{ fontWeight: 600 }}>
              Pick a time with Seek Marketing Partners
            </div>
            <p style={{ fontSize: 13, color: "#475467", marginBottom: 0 }}>
              Choose a slot that works for you. We’ll send the Teams invite and
              confirmation straight away.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSlotsVisible((prev) => !prev)}
            style={{
              border: "none",
              background: "transparent",
              color: "#2563eb",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {slotsVisible ? "Hide slots" : "Show slots"}
          </button>
        </div>
        {!slotsVisible ? null : (
          <form
            onSubmit={handleBook}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 12,
            }}
          >
            <input
              className="text-black"
              value={leadFields.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              placeholder="Full name"
              style={inputStyle}
            />
            <input
              className="text-black"
              value={leadFields.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              placeholder="Work email"
              style={inputStyle}
            />
            <input
              className="text-black"
              value={leadFields.company}
              onChange={(e) => handleFieldChange("company", e.target.value)}
              placeholder="Company (optional)"
              style={inputStyle}
            />
            <textarea
              className="text-black"
              value={leadFields.notes}
              onChange={(e) => handleFieldChange("notes", e.target.value)}
              placeholder="Context (optional)"
              style={{ ...inputStyle, minHeight: 60, resize: "vertical" }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 13, color: "#475467" }}>
                Availability (UK time)
              </span>
              <button
                type="button"
                onClick={loadSlots}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#2563eb",
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                Refresh
              </button>
            </div>
            <div style={slotGridStyle}>
              {slots.loading && (
                <div style={{ gridColumn: "1 / -1", fontSize: 13 }}>
                  Checking availability…
                </div>
              )}
              {!slots.loading && slots.error && (
                <div
                  className="text-black"
                  style={{
                    gridColumn: "1 / -1",
                    fontSize: 13,
                    color: "#b42318",
                  }}
                >
                  {slots.error}
                </div>
              )}
              {!slots.loading && !slots.error && slots.items.length === 0 && (
                <div
                  className="text-black"
                  style={{ gridColumn: "1 / -1", fontSize: 13 }}
                >
                  No open slots. Email us and we’ll find a time.
                </div>
              )}
              {slots.items.map((slot) => {
                const active =
                  selectedSlot && selectedSlot.startISO === slot.startISO;
                return (
                  <button
                    type="button"
                    key={slot.startISO}
                    onClick={() => setSelectedSlot(slot)}
                    style={{
                      borderRadius: 10,
                      border: active
                        ? "2px solid #111827"
                        : "1px solid #e5e7eb",
                      padding: "8px 10px",
                      fontSize: 13,
                      cursor: "pointer",
                      background: active ? "#111827" : "#fff",
                      color: active ? "#fff" : "#111827",
                    }}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
            {bookingError && (
              <div style={{ fontSize: 13, color: "#b42318" }}>
                {bookingError}
              </div>
            )}
            <button
              type="submit"
              disabled={bookingStatus === "submitting"}
              style={{
                marginTop: 4,
                border: "none",
                borderRadius: 10,
                padding: "10px 12px",
                background: "#111827",
                color: "#fff",
                cursor: "pointer",
                opacity: bookingStatus === "submitting" ? 0.7 : 1,
              }}
            >
              {bookingStatus === "submitting"
                ? "Booking..."
                : selectedSlot
                ? `Book ${selectedSlot.label}`
                : "Book this meeting"}
            </button>
          </form>
        )}
      </div>
    );
  }

  function renderConfirmationCard() {
    if (!confirmation) return null;
    const friendlyDate = new Date(confirmation.startISO).toLocaleString(
      "en-GB",
      {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: DEFAULT_TIMEZONE,
      }
    );
    return (
      <div style={cardStyle}>
        <div style={{ fontWeight: 600 }}>{MEETING_TITLE}</div>
        <div style={{ fontSize: 13, color: "#475467", marginTop: 2 }}>
          {friendlyDate}
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {confirmation.joinUrl && (
            <a
              href={confirmation.joinUrl}
              target="_blank"
              rel="noreferrer"
              style={primaryButtonStyle}
            >
              Join Teams meeting
            </a>
          )}
          <button
            type="button"
            onClick={handleDownloadICS}
            style={secondaryButtonStyle}
          >
            Add to calendar (.ICS)
          </button>
          <button
            type="button"
            onClick={prefillProjectDetails}
            style={ghostButtonStyle}
          >
            Share project details now
          </button>
        </div>
        {emailStatus === "sent" && (
          <div style={{ fontSize: 12, color: "#15803d", marginTop: 10 }}>
            Confirmation sent to {confirmation.email}.
          </div>
        )}
        {emailStatus === "error" && (
          <div style={{ fontSize: 12, color: "#b42318", marginTop: 10 }}>
            We couldn’t send the confirmation email automatically, but your slot
            is booked.
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        aria-label="Ask Seek"
        onClick={() => setOpen(true)}
        style={bubbleStyle}
      >
        {/* 💬 */}
        <StaticImage
          src="../images/SMPIconWhite.png"
          alt="AskSeek Logo"
          className="!w-[30px] !h-[30px]"
          objectFit="contain"
        />
      </button>

      {open && (
        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <span>Ask Seek</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-black"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ flex: 1, padding: 16, overflowY: "auto" }}>
            {renderIntroMessage()}
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  margin: "8px 0",
                  textAlign: m.role === "user" ? "right" : "left",
                }}
              >
                <div
                  className="text-black"
                  style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: 12,
                    background: m.role === "user" ? "#eef2ff" : "#f8fafc",
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ fontSize: 13, color: "#475467", marginTop: 6 }}>
                {`Thinking${".".repeat(dotCount + 1)}`}
              </div>
            )}
            {renderSlotPicker()}
            {renderConfirmationCard()}
          </div>

          <form onSubmit={onSubmit} style={inputRowStyle}>
            <input
              ref={inputRef}
              className="text-black"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              style={inputFieldStyle}
            />
            <button type="submit" disabled={loading} style={sendButtonStyle}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function track(event, payload = {}) {
  if (typeof window === "undefined") return;
  if (!window.dataLayer) {
    window.dataLayer = [];
  }
  window.dataLayer.push({ event, ...payload });
}

const bubbleStyle = {
  position: "fixed",
  right: 20,
  bottom: 20,
  width: 64,
  height: 64,
  borderRadius: 32,
  boxShadow: "0 8px 24px rgba(0,0,0,.2)",
  border: "none",
  cursor: "pointer",
  zIndex: 9999,
  background: "#1F1F1F",
};

const panelStyle = {
  position: "fixed",
  right: 20,
  bottom: 100,
  width: 360,
  maxWidth: "90vw",
  height: 560,
  background: "#fff",
  borderRadius: 16,
  boxShadow: "0 16px 48px rgba(0,0,0,.25)",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  zIndex: 9999,
};

const panelHeaderStyle = {
  padding: "12px 16px",
  fontWeight: 600,
  borderBottom: "1px solid #eee",
  display: "flex",
  justifyContent: "space-between",
};

const inputRowStyle = {
  display: "flex",
  gap: 8,
  padding: 12,
  borderTop: "1px solid #eee",
};

const inputFieldStyle = {
  flex: 1,
  border: "1px solid #e5e7eb",
  borderRadius: 8,
  padding: "10px 12px",
};

const sendButtonStyle = {
  border: "none",
  background: "#111827",
  color: "#fff",
  borderRadius: 8,
  padding: "10px 14px",
  cursor: "pointer",
};

const cardStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 12,
  marginTop: 12,
  background: "#fff",
};

const inputStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: 8,
  padding: "8px 10px",
  fontSize: 14,
};

const slotGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 8,
};

const primaryButtonStyle = {
  display: "inline-flex",
  justifyContent: "center",
  alignItems: "center",
  textDecoration: "none",
  borderRadius: 10,
  padding: "10px 12px",
  background: "#111827",
  color: "#fff",
  fontSize: 14,
};

const secondaryButtonStyle = {
  borderRadius: 10,
  padding: "10px 12px",
  border: "1px solid #111827",
  background: "#fff",
  color: "#111827",
  cursor: "pointer",
  fontSize: 14,
};

const ghostButtonStyle = {
  borderRadius: 10,
  padding: "10px 12px",
  border: "1px dashed #cbd5f5",
  background: "#f8fafc",
  color: "#111827",
  cursor: "pointer",
  fontSize: 13,
};

const introListStyle = {
  margin: "8px 0",
  paddingLeft: 18,
  fontSize: 13,
  color: "#111827",
  lineHeight: 1.4,
};
