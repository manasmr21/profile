const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

export const invitationsEnabled = Boolean(serviceId && templateId && publicKey);

export async function sendInvitation(form: FormData, playerName: string) {
  if (!serviceId || !templateId || !publicKey) {
    throw new Error("Invitation service is not configured.");
  }

  const field = (key: string) => String(form.get(key) ?? "").trim();
  const company = field("company_name");
  const name = field("recruiter_name");
  const email = field("recruiter_email");
  const details = field("opportunity_details");
  const { send } = await import("@emailjs/browser");
  await send(serviceId, templateId, {
    user_name: name,
    user_email: email,
    description: `Company: ${company}\n\n${details}`,
    company_name: company,
    recruiter_name: name,
    recruiter_email: email,
    opportunity_details: details,
    player_name: playerName,
  }, { publicKey });
}
