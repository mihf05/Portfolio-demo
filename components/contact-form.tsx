"use client"

import { useState, type FormEvent } from "react"
import { Send, Loader2, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Status = "idle" | "sending" | "sent" | "error"

const budgets = ["< 5k", "5–15k", "15–40k", "40k+", "Not sure yet"]

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [budget, setBudget] = useState<string>(budgets[1])
  const [error, setError] = useState<string>("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus("sending")
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: `${data.get("subject")} — budget ${budget}`,
          message: data.get("message"),
        }),
      })

      if (!response.ok) throw new Error("Request failed")

      setStatus("sent")
      form.reset()
    } catch {
      setStatus("error")
      setError("Something went wrong sending that. Email me directly and I will pick it up.")
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground/40 focus:ring-2 focus:ring-ring/20"

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow">
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" placeholder="Ada Lovelace" className={cn(fieldClass, "mt-3")} />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={cn(fieldClass, "mt-3")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="eyebrow">
          What is it about?
        </label>
        <input id="subject" name="subject" required placeholder="A new product, a rebrand, a rescue mission…" className={cn(fieldClass, "mt-3")} />
      </div>

      <fieldset>
        <legend className="eyebrow">Rough budget</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {budgets.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setBudget(option)}
              aria-pressed={budget === option}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-xs transition-colors",
                budget === option
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="eyebrow">
          Tell me more
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="What are you building, who is it for, and when does it need to exist?"
          className={cn(fieldClass, "mt-3 resize-y")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending
            </>
          ) : status === "sent" ? (
            <>
              <Check className="h-4 w-4" /> Sent
            </>
          ) : (
            <>
              Send message <Send className="h-4 w-4" />
            </>
          )}
        </button>

        <p aria-live="polite" className="text-sm text-muted-foreground">
          {status === "sent" && "Thanks — I reply to everything within a working day."}
          {status === "error" && <span className="text-destructive">{error}</span>}
        </p>
      </div>
    </form>
  )
}
