const ORGANIZER_EMAIL = process.env.GATSBY_COMPANY_EMAIL || 'meetings@seekmarketingpartners.com';

export function generateICS({ title, description, startISO, endISO, location, organizer, url }) {
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
  const fmt = (date) => {
    const d = new Date(date);
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  };
  const uid = `${Date.now()}@seekmarketingpartners.com`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Seek Marketing Partners//AskSeek//EN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${fmt(Date.now())}`,
    `DTSTART:${fmt(startISO)}`,
    `DTEND:${fmt(endISO)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}\\nJoin: ${url || ''}`,
    `LOCATION:${location || 'Online'}`,
    `ORGANIZER;CN=${organizer || 'Seek Marketing Partners'}:MAILTO:${ORGANIZER_EMAIL}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\n');
}
