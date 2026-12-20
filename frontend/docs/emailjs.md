# Recruitment email setup

1. In the [EmailJS dashboard](https://dashboard.emailjs.com/), connect an email service and copy its Service ID into `NEXT_PUBLIC_EMAILJS_SERVICE_ID`.
2. Open your existing template. Set **To Email** to your own fixed inbox and keep the service's default sender address. Set **Reply-To** to `{{user_email}}`.
3. Use the subject `Guild invitation from {{company_name}}`. The form sends the recruiter's name and email as `user_name` and `user_email`. The `description` includes the company and opportunity details.

   ```text
   Hello Manas,

   You got a new message from {{user_name}}:

   Email: {{user_email}}

   {{description}}
   ```

4. Save the template and put its Template ID into `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`. Copy your account's Public Key into `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
5. Fill in the three values in `.env.local` beside `package.json` and restart the development server. If the file is missing, copy `.env.example` first. Set the same variables in your hosting environment before building or redeploying.

All three settings are visible in the browser. Never use a private key or email password here.

If any setting is missing or blank at build time, **Recruit player** opens Gmail compose in a new tab with the recipient from `profile.links.email` in `app/profile.ts`. Visitors may need to sign in to Gmail. With all three settings present, the button opens the invitation form.
