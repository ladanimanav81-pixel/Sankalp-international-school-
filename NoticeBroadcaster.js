// Holiday & Fees Notice Broadcaster
export function buildCircularPayload({ category, language, audience, message, attachmentName = null }) {
  return {
    school: 'Sankalp International School',
    category,
    language,
    audience,
    message,
    attachmentName,
    createdAt: new Date().toISOString()
  };
}
