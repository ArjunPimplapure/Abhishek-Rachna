import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingDetails';
import { AlponaDivider, BrassDiya } from './BengaliMotifs';

export function RsvpSection() {
  return (
    <section
      id="rsvp"
      className="relative overflow-hidden py-16 sm:py-28 px-4 sm:px-6 paper-texture"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-3 flex justify-center">
            <BrassDiya className="animate-diya-glow h-10 w-10" />
          </div>

          <p className="text-xs uppercase tracking-[0.26em] text-[#9E1B24] font-semibold">
            RSVP
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-wide text-[#5A0F16] uppercase [text-wrap:balance]">
            {WEDDING_DATA.rsvp.heading}
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-display text-lg sm:text-2xl italic text-[#523E36]">
            {WEDDING_DATA.rsvp.subtitle}
          </p>

          <div className="my-7 flex justify-center">
            <AlponaDivider className="h-8 w-52 text-[#B88A3B]" />
          </div>

          {/* Hosts */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
            {WEDDING_DATA.rsvp.hosts.map((host, idx) => (
              <React.Fragment key={host}>
                <p className="font-display text-2xl sm:text-4xl font-semibold tracking-wide text-[#2A1915]">
                  {host}
                </p>
                {idx < WEDDING_DATA.rsvp.hosts.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline font-display text-2xl text-[#B88A3B]"
                  >
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Three RSVP Contact Cards */}
          <div className="mx-auto mt-9 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-4">
            {WEDDING_DATA.rsvp.contacts.map((contact) => (
              <div
                key={contact.display}
                className="flex flex-col justify-between rounded-2xl border border-[#B88A3B]/45 bg-[#FFFDF9] p-5 shadow-[0_10px_28px_rgba(90,15,22,0.07)]"
              >
                <p className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#5A0F16] tabular-nums">
                  {contact.display}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a
                    href={contact.telHref}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#9E1B24] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF9] transition-colors hover:bg-[#7A131A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A3B]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#236B3F] bg-[#1F5E37] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF9] transition-colors hover:bg-[#174A2B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A3B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
