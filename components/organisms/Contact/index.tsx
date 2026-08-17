'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import SectionHeading from '@/components/molecules/SectionHeading'
import Button from '@/components/atoms/Button'
import Input from '@/components/molecules/Input'
import { SITE_AUTHOR } from '@/lib/site'

// EmailJS Configuration
// Replace these with your EmailJS credentials from https://www.emailjs.com/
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
        // If keys are not set up yet, fallback to mailto link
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
    <section className="relative py-16" id="contact">
      <SectionHeading
        num="06"
        label="CONTACT"
        title="Get In Touch"
        aside={
          <>
            ~/contact
            <br />
            <span className="text-[var(--accent)]">● direct dispatch</span>
          </>
        }
      />
      <div className="grid grid-cols-[1fr_1.1fr] gap-8 max-[940px]:grid-cols-1">
        <div className="flex flex-col gap-6">
          <a
            href={`mailto:${SITE_AUTHOR.email}`}
            className="font-[family-name:var(--font-mono)] text-[clamp(20px,2.4vw,28px)] tracking-[-0.02em] text-[var(--text-bright)] inline-block pb-1 border-b border-dashed border-[var(--border-strong)] transition-[color,border-color] duration-200 hover:text-[var(--accent)] hover:border-[var(--accent)]"
          >
            {SITE_AUTHOR.email} →
          </a>
          <div className="flex flex-col gap-2">
            {[
              { key: 'role', val: 'Full-Stack Developer' },
              { key: 'education', val: 'IIIT Una (CSE 2025–2029)' },
              { key: 'phone', val: SITE_AUTHOR.phone },
              { key: 'github', val: '@Nikhil31102007' },
              { key: 'linkedin', val: 'in/nikhil-mishra-8957s40' },
              { key: 'leetcode', val: 'u/lllyodfronterra' },
            ].map(({ key, val }) => (
              <div
                key={key}
                className="font-[family-name:var(--font-mono)] text-[13px] text-[var(--text-dim)]"
              >
                <span className="text-[var(--text-faint)] mr-2.5">$ {key}:</span>
                <span className="text-[var(--text-bright)]">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <form
          className="border border-[var(--border)] bg-[var(--surface)] rounded-[14px] p-6"
          onSubmit={handleSubmit}
        >
          <Input.Field>
            <Input.Label htmlFor="name" required>
              NAME
            </Input.Label>
            <Input.Text id="name" name="name" required disabled={sent} placeholder="Your Name" />
          </Input.Field>
          <Input.Field>
            <Input.Label htmlFor="email" required>
              EMAIL
            </Input.Label>
            <Input.Text
              id="email"
              name="email"
              type="email"
              required
              disabled={sent}
              placeholder="you@example.com"
            />
          </Input.Field>
          <Input.Field>
            <Input.Label htmlFor="msg" required>
              MESSAGE
            </Input.Label>
            <Input.Textarea
              id="msg"
              name="msg"
              required
              minLength={5}
              maxLength={2000}
              placeholder="Write your message here..."
              disabled={sent}
            />
          </Input.Field>
          <div className="flex items-center justify-between pt-1.5">
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-faint)]">
              powered by emailjs · client-side
            </span>
            <Button as="button" type="submit" variant="primary" disabled={sent || loading}>
              {loading ? 'sending…' : 'send message'}
            </Button>
          </div>
          {sent && (
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mt-3 flex items-center gap-1.5">
              ● message sent successfully.
            </p>
          )}
          {error && (
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mt-3 flex items-center gap-1.5">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
