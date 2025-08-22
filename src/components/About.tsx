"use client";

import Section from "./Section";
import { motion } from "framer-motion";
import clsx from "clsx";
import { smoothScrollTo } from "@/lib/smoothScroll";
import Link from "next/link";

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 md:grid-cols-12">
        {/* Left: heading + intro */}
        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="text-3xl font-bold">Om mig</h2>
            <p className="mt-4 text-white/80">
              Jeg er en selvlært webudvikler med fokus på MERN-stacken (MongoDB,
              Express, React, Node). Derudover har jeg snart afsluttet en
              uddannelse som multimediedesigner. Jeg brænder for at omsætte
              idéer til brugercentrerede, hurtige og tilgængelige løsninger
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "MERN-stack",
                "Next.js",
                "Tailwind",
                "SEO",
                "Tilgængelighed",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              <Link
                href="#projects"
                className="rounded-md bg-white/10 px-4 py-2 text-sm hover:bg-white/15"
              >
                Se projekter
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right: highlights / facts */}
        <div className="md:col-span-7">
          <div className="grid gap-6 md:grid-cols-2">
            <Card title="Teknisk fokus">
              <ul className="space-y-2 text-sm text-white/80">
                <li>Komponent-drevet UI i React/Next.js</li>
                <li>API’er i Node/Express (REST/JSON)</li>
                <li>Data med Supabase eller MongoDB</li>
                <li>Performance, test og SEO</li>
              </ul>
            </Card>

            <Card title="Uddannelse & baggrund">
              <ul className="space-y-2 text-sm text-white/80">
                <li>Multimediedesigner</li>
                <li>Selvlært udvikler – læring via kurser og projekter</li>
                <li>Samarbejde i Git/GitHub &amp; design udlevering i Figma</li>
              </ul>
            </Card>

            <Card title="Hvordan jeg arbejder">
              <ul className="space-y-2 text-sm text-white/80">
                <li>Starter med mål, målgruppe og brugerflow</li>
                <li>Iterativt: design → bygge → teste → optimere</li>
                <li>Klar kommunikation og feedback</li>
              </ul>
            </Card>

            <Card title="Lige nu">
              <ul className="space-y-2 text-sm text-white/80">
                <li>Fornyer MERN-stack og Next.js viden</li>
                <li>Åben for jobmuligheder</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Card({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4 }}
      className={clsx(
        "rounded-2xl bg-white/5 p-5 shadow-[--shadow-soft] backdrop-blur",
        className
      )}
    >
      <h3 className="mb-3 text-sm font-semibold text-white/90">{title}</h3>
      {children}
    </motion.div>
  );
}
