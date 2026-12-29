import { OVERAGE_PACKS, ADD_ONS, formatUsd } from "@/configs/plans"
import { BRANDING } from "@/configs/branding"
import { ArrowRight } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/marketing/motion/reveal"
import { CreditTerm } from "./credit-term"

/** The static half of /pricing: usage, overage packs, add-ons, enterprise CTA. */
export function PricingDetails() {
  return (
    <>
        <Reveal as="section" className="max-w-[1000px] mx-auto px-8 pb-16 border-t border-border-muted pt-16">
          <h2 className="text-2xl sm:text-[2rem] font-bold text-text-loud mb-3">
            Simple Usage-Based Pricing
          </h2>
          <p className="text-text-secondary text-lg mb-6">
            <CreditTerm>Credits</CreditTerm> power your AI operations.
          </p>
          <ul className="space-y-2 text-text-loud">
            <li className="flex gap-2">
              <span className="text-primary font-mono">&gt;</span>
              AI model usage
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-mono">&gt;</span>
              Workflows
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-mono">&gt;</span>
              Automations
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-mono">&gt;</span>
              Vector search
            </li>
          </ul>
        </Reveal>

        <section className="max-w-[1000px] mx-auto px-8 pb-16">
          <Reveal as="h2" className="text-xl font-bold text-text-loud mb-6">
            Overage packs
          </Reveal>
          <RevealGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {OVERAGE_PACKS.map((pack) => (
              <RevealItem
                key={pack.credits}
                className="rounded-2xl border border-border-muted bg-[var(--card-bg)] p-6 text-center shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
              >
                <p className="text-2xl font-bold text-text-loud">
                  {pack.credits.toLocaleString("en-US")} credits
                </p>
                <p className="mt-2 font-mono text-lg text-primary">
                  {formatUsd(pack.priceUsd)}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-4 text-sm text-text-secondary max-w-xl">
            Only pay for what you use beyond your plan.
          </p>
        </section>

        <Reveal as="section" className="max-w-[1000px] mx-auto px-8 pb-20">
          <h2 className="text-xl font-bold text-text-loud mb-6">
            Extend Your AI Workforce
          </h2>
          <ul className="divide-y divide-[var(--border-color)] rounded-2xl border border-border-muted bg-[var(--card-bg)] shadow-[var(--shadow-sm)] overflow-hidden">
            {ADD_ONS.map((a) => (
              <li
                key={a.name}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4"
              >
                <span className="text-text-loud font-medium">{a.name}</span>
                <span className="font-mono text-primary">{a.price}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <section className="max-w-[1000px] mx-auto px-8 pb-24">
          <Reveal className="rounded-2xl border border-border-muted bg-background-faint p-10 text-center relative overflow-hidden shadow-[var(--shadow-sm)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.05)_0%,transparent_70%)] pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-text-loud mb-3">
                Need a Custom Deployment?
              </h3>
              <p className="text-text-secondary max-w-lg mx-auto mb-6">
                Talk to us about enterprise infrastructure, SLAs, and credit volume for your organization.
              </p>
              <a
                href={BRANDING.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-gradient font-bold text-sm uppercase px-8 py-4"
              >
                Contact Sales <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          <p className="mt-8 text-text-secondary text-sm text-center font-mono">
            &gt; Payments processed securely via Stripe. Cancel anytime.
          </p>
        </section>
    </>
  )
}
