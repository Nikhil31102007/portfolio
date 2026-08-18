'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import SectionHeading from '@/components/molecules/SectionHeading'
import Button from '@/components/atoms/Button'
import Input from '@/components/molecules/Input'
import { SITE_AUTHOR } from '@/lib/site'

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_nikhil'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_nikhil'
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key'

const Contact = () => {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = e.currentTarget

    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const message = (form.elements.namedItem('msg') as HTMLTextAreaElement).value

    try {
      if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY === 'your_public_key') {
        window.location.href = `mailto:${SITE_AUTHOR.email}?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`
        setSent(true)
        return
      }

      const now = new Date()
      const timeStr = now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: name,
          from_name: name,
          email: email,
          from_email: email,
          reply_to: email,
          message: message,
          time: timeStr,
          to_name: SITE_AUTHOR.name,
        },
        EMAILJS_PUBLIC_KEY,
      )
      setSent(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError('Failed to dispatch message via EmailJS. Falling back to mailto...')
      setTimeout(() => {
        window.location.href = `mailto:${SITE_AUTHOR.email}?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`
      }, 1200)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative py-12" id="contact">
      <SectionHeading
        num="06"
        label="COMMUNICATION DISPATCH"
        title="Get In Touch"
        aside={
          <>
            ~/contact
            <br />
            <span className="text-[var(--accent)]">[status::online]</span>
          </>
        }
      />
      <div className="grid grid-cols-[1fr_1.1fr] gap-6 max-[940px]:grid-cols-1">
        <div className="flex flex-col gap-4">
          <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mb-0.5">
            <div className="text-[var(--accent)] font-semibold">
              ┌──(nikhil㉿kali)-[~/contact]
            </div>
            <div className="text-[var(--text-dim)]">
              <span className="text-[var(--accent)] font-bold">└─$ </span>
              <span className="text-[var(--text-bright)]">cat /dev/contact_info</span>
            </div>
          </div>

          <a
            href={`mailto:${SITE_AUTHOR.email}`}
            className="cursor-target font-[family-name:var(--font-mono)] text-[clamp(18px,2.2vw,24px)] tracking-[-0.02em] text-[var(--text-bright)] inline-block pb-0.5 border-b border-dashed border-[var(--border-strong)] transition-[color,border-color] duration-200 hover:text-[var(--accent)] hover:border-[var(--accent)]"
          >
            {SITE_AUTHOR.email} →
          </a>

          <div className="flex flex-col gap-1.5 font-[family-name:var(--font-mono)]">
            {[
              { key: 'role', val: 'Full-Stack Developer' },
              { key: 'education', val: 'IIIT Una (CSE 2025–2029)' },
              { key: 'phone', val: SITE_AUTHOR.phone },
              { key: 'github', val: '@Nikhil31102007' },
              { key: 'linkedin', val: 'in/nikhil-mishra-8957s40' },
              { key: 'leetcode', val: 'u/lllyodfronterra' },
              { key: 'os', val: 'Kali Linux / Debian x86_64' },
            ].map(({ key, val }) => (
              <div
                key={key}
                className="text-[12.5px] text-[var(--text-dim)] flex items-center gap-2"
              >
                <span className="text-[var(--text-faint)] select-none">$ {key}:</span>
                <span className="text-[var(--text-bright)]">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <form
          className="border border-[var(--border)] bg-[var(--surface)] rounded-2xl p-5 font-[family-name:var(--font-mono)]"
          onSubmit={handleSubmit}
        >
          <div className="text-[11px] text-[var(--accent)] mb-3 font-semibold">
            &gt; ./dispatch_message.sh --interactive
          </div>

          <Input.Field>
            <Input.Label htmlFor="name" required>
              [PARAM::NAME]
            </Input.Label>
            <Input.Text id="name" name="name" required disabled={sent} placeholder="Your Name" />
          </Input.Field>
          <Input.Field>
            <Input.Label htmlFor="email" required>
              [PARAM::EMAIL]
            </Input.Label>
            <Input.Text
              id="email"
              name="email"
              type="email"
              required
              disabled={sent}
              placeholder="you@domain.com"
            />
          </Input.Field>
          <Input.Field>
            <Input.Label htmlFor="msg" required>
              [PARAM::PAYLOAD]
            </Input.Label>
            <Input.Textarea
              id="msg"
              name="msg"
              required
              minLength={5}
              maxLength={2000}
              placeholder="Enter message payload here..."
              disabled={sent}
            />
          </Input.Field>
          <div className="flex items-center justify-between pt-1">
            <span className="font-[family-name:var(--font-mono)] text-[10.5px] text-[var(--text-faint)]">
              [protocol::smtp-relay]
            </span>
            <Button as="button" type="submit" variant="primary" disabled={sent || loading}>
              {loading ? '[ dispatching... ]' : '[ ./send.sh ]'}
            </Button>
          </div>
          {sent && (
            <p className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--accent)] mt-2.5 flex items-center gap-1.5">
              [✓] message dispatched successfully.
            </p>
          )}
          {error && (
            <p className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--accent)] mt-2.5 flex items-center gap-1.5">
              [!] {error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
