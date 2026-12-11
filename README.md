# Kaveri B — Developer Portfolio

Responsive single-page developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## EmailJS Contact Form Setup

The Contact section uses `@emailjs/browser` to send visitor messages directly to `kaverib@student.tce.edu` with `Reply-To` set to the visitor's email address.

### 1. Create an EmailJS Service
1. Sign in to [EmailJS](https://www.emailjs.com/).
2. Go to **Email Services** → **Add New Service**.
3. Choose **Gmail** and connect your `kaverib@student.tce.edu` Google account.
4. Copy the generated **Service ID** (for `VITE_EMAILJS_SERVICE_ID`).

### 2. Create an EmailJS Template
1. Go to **Email Templates** → **Create New Template**.
2. Set the template fields in EmailJS:
   - **To Email:** `kaverib@student.tce.edu` (or `{{to_email}}`)
   - **From Name:** `{{from_name}}`
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `{{subject}}` *(the app sends `"New Portfolio Contact – [Visitor Name]"`)*.
3. Use this body template so every submitted detail and timestamp appears cleanly in Gmail:

```text
You received a new contact message from your portfolio website.

Visitor Name: {{visitor_name}}
Visitor Email: {{visitor_email}}
Subject: {{visitor_subject}}
Submitted At: {{submitted_at}}

Message:
{{message}}
```

4. Save the template and copy the **Template ID** (for `VITE_EMAILJS_TEMPLATE_ID`).

### 3. Add Your Public Key & Environment Variables
1. In EmailJS, open **Account** → **General** and copy your **Public Key** (`VITE_EMAILJS_PUBLIC_KEY`).
2. Create `.env.local` in the project root (never commit `.env` or `.env.local`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

3. For production deployment (Vercel, Netlify, Cloudflare Pages, etc.), add those exact three `VITE_EMAILJS_*` variables in your platform's **Environment Variables** settings and redeploy.
