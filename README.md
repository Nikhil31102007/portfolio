# nikhil.dev — Personal Portfolio

A minimalist, terminal-aesthetic developer portfolio for **Nikhil Mishra**, showcasing projects, skills, academics, and experience.

**Live:** [nikhil.dev](https://nikhil.dev)

---

## About

- **Developer:** Nikhil Mishra
- **Role:** Full-Stack Developer | AI & Backend Enthusiast
- **Education:** B.Tech in Computer Science & Engineering, Indian Institute of Information Technology Una (2025–2029)
- **LeetCode:** 150+ Data Structures & Algorithms problems solved

---

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS + CSS Variables (Dark & Light Theme)
- **Contact:** EmailJS (`@emailjs/browser`)
- **Fonts:** Geist Sans + JetBrains Mono

---

## Setup & Running Locally

```bash
# Install dependencies
pnpm install
# or: npm install

# Start development server
pnpm dev
# or: npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Configuration

### 1. Profile Picture
Drop your image into `public/profile.png` (replacing the placeholder). The site automatically renders it with modern styling in the hero section.

### 2. EmailJS Setup (Optional)
To receive emails directly through the contact form:
1. Register at [emailjs.com](https://www.emailjs.com/)
2. Create an Email Service and Template with variables: `from_name`, `from_email`, `message`, `to_name`
3. Add your keys to an `.env.local` file or update `components/organisms/Contact/index.tsx`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

*(If EmailJS keys are not provided, the contact form seamlessly defaults to standard direct mailto dispatch).*

---

## License

MIT © Nikhil Mishra
