import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tunza Mzazi | Nurse-led care for your parents in Kenya",
  description:
    "Nurse-led care coordination and daily wellness updates for Kenyan families abroad. Know how Mum or Dad is doing today, not next week.",
};

const ICONS: Record<string, string> = {
  calendar:
    "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  heart:
    "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z",
  document:
    "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z",
  shield:
    "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  bell:
    "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0",
  users:
    "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  phone:
    "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z",
  check: "M4.5 12.75l6 6 9-13.5",
};

function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[name]} />
    </svg>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-bold text-blue-950">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-900 to-emerald-600 text-white">
        <Icon name="heart" className="h-4 w-4" />
      </span>
      Tunza Mzazi
    </span>
  );
}

const steps = [
  {
    title: "Create your family account",
    text: "Add your parent's profile: health conditions, medications, location and emergency contacts.",
  },
  {
    title: "Choose your care plan",
    text: "Pick the level of support that fits, from coordination only to full concierge care.",
  },
  {
    title: "Get matched with care",
    text: "A nurse coordinates caregivers, doctors and facilities near your parent in Kenya.",
  },
  {
    title: "Stay informed every day",
    text: "See daily updates, nurse notes and alerts from wherever you are in the world.",
  },
];

const tiers = [
  {
    name: "Care Coordination",
    tag: "Stay organised",
    points: [
      "Appointment scheduling and reminders",
      "Medical records organised in one place",
      "Provider contacts at your fingertips",
      "Weekly family updates",
    ],
  },
  {
    name: "Coordination + Clinical Oversight",
    tag: "Most popular",
    featured: true,
    points: [
      "Everything in Care Coordination",
      "Review of lab results and doctor notes",
      "Medication tracking",
      "Early identification of concerns",
    ],
  },
  {
    name: "Full Concierge Care",
    tag: "Complete peace of mind",
    points: [
      "Everything in Clinical Oversight",
      "Caregiver management",
      "Accompaniment to appointments",
      "Emergency support and home visits",
      "Monthly family review meetings",
    ],
  },
];

const features = [
  { icon: "heart", title: "Daily wellness updates", text: "Mood, meals, activity and medications, reported every day." },
  { icon: "document", title: "Medical records vault", text: "Lab results, prescriptions and discharge summaries, stored securely and shared with your family." },
  { icon: "calendar", title: "Appointment tracking", text: "Never miss a clinic visit. See what is coming and what the doctor said." },
  { icon: "bell", title: "Alerts that matter", text: "Get notified quickly when something needs your attention." },
  { icon: "users", title: "Caregiver oversight", text: "Know that care at home is happening, with a nurse reviewing the reports." },
  { icon: "phone", title: "Emergency coordination", text: "A nurse-led response when your parent needs help fast." },
];

const faqs = [
  {
    q: "Who provides the care?",
    a: "Care is coordinated by a Registered Nurse. Caregivers, nurses, doctors, hospitals and hospices listed on Tunza Mzazi are vetted before they appear to families.",
  },
  {
    q: "Can I see how my parent is doing every day?",
    a: "Yes. Your family dashboard brings together daily check-ins, medication updates, nurse notes and alerts, so you are never guessing.",
  },
  {
    q: "Is my parent's health information private?",
    a: "We treat health data as sensitive personal data. Records are shared only with the family members you approve, in line with Kenya's Data Protection Act.",
  },
  {
    q: "Which parts of Kenya do you cover?",
    a: "We are starting with selected counties and growing from there. Providers state the areas they serve, so you can see who is near your parent.",
  },
  {
    q: "I am a caregiver, nurse or care facility. Can I join?",
    a: "Yes. Create a provider account, tell families where you work, what you do and how you care for people. Our team reviews every application.",
  },
];

export default function Home() {
  return (
    <div className="bg-white text-slate-800">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/"><Logo /></Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#how" className="hover:text-blue-900">How it works</a>
            <a href="#plans" className="hover:text-blue-900">Care plans</a>
            <a href="#features" className="hover:text-blue-900">Features</a>
            <a href="#providers" className="hover:text-blue-900">For caregivers</a>
            <a href="#faq" className="hover:text-blue-900">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-blue-900">Log in</Link>
            <Link href="/signup" className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-800">
              Get started
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <Icon name="shield" className="h-4 w-4" /> Nurse-led care coordination
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-blue-950 md:text-5xl">
              Know how Mum or Dad is doing today, not next week.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Tunza Mzazi connects Kenyans abroad with trusted nurses, caregivers, doctors and
              hospitals, so your parents get safe, coordinated and compassionate care while you
              stay informed from anywhere.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-900/20 hover:bg-blue-800">
                Get started
              </Link>
              <a href="#how" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:border-blue-900 hover:text-blue-900">
                See how it works
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {["Registered Nurse oversight", "Vetted caregivers", "Built for diaspora families"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-emerald-600" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboard preview */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-200/50 to-emerald-200/50 blur-2xl" />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-900">MW</div>
                  <div>
                    <p className="font-semibold text-slate-900">Mama Wanjiru</p>
                    <p className="text-xs text-slate-500">Nairobi County</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Doing well today</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  ["Medications", "3 of 3"],
                  ["Meals", "3 of 3"],
                  ["Blood pressure", "128/82"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-1 text-lg font-bold text-blue-950">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Nurse note</p>
                <p className="mt-1 text-sm text-slate-700">
                  Morning walk completed. Spirits good. Next clinic visit confirmed for Thursday.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-950 px-4 py-3 text-sm text-white">
                <span className="flex items-center gap-2"><Icon name="calendar" className="h-4 w-4" /> Next appointment</span>
                <span className="font-semibold">Thu, 10:30 AM</span>
              </div>
              <p className="mt-3 text-center text-xs text-slate-400">Sample data for illustration</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-950">Caring from far away is hard</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            When you live abroad, it is difficult to know whether your parents are safe, taking
            their medicines, attending appointments and coping well on their own. That distance
            brings anxiety, delays in care and very little visibility. Tunza Mzazi closes that gap.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">How it works</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">From sign-up to peace of mind</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Care plans</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">Support that fits your family</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">Start light and add more support as your parent needs it.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={
                  "relative flex flex-col rounded-2xl p-7 " +
                  (t.featured
                    ? "border-2 border-blue-900 bg-white shadow-xl"
                    : "border border-slate-200 bg-white shadow-sm")
                }
              >
                <span className={"text-xs font-semibold uppercase tracking-wide " + (t.featured ? "text-blue-900" : "text-emerald-600")}>
                  {t.tag}
                </span>
                <h3 className="mt-2 text-xl font-bold text-blue-950">{t.name}</h3>
                <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-700">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-emerald-600" /> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={
                    "mt-7 rounded-lg px-4 py-2.5 text-center text-sm font-semibold " +
                    (t.featured
                      ? "bg-blue-900 text-white hover:bg-blue-800"
                      : "border border-slate-300 text-slate-700 hover:border-blue-900 hover:text-blue-900")
                  }
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">Pricing is shared when you join. No commitment to sign up.</p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Features</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">Everything your family needs in one place</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 p-6 transition hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROVIDERS */}
      <section id="providers" className="scroll-mt-20 bg-blue-950 py-20 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">For caregivers and providers</p>
            <h2 className="mt-2 text-3xl font-bold">Offer your care to families around the world</h2>
            <p className="mt-4 leading-relaxed text-blue-100">
              Caregivers, nurses, doctors, hospitals, hospices and home care agencies can list their
              services on Tunza Mzazi. Tell families where you work, what you do and how you look
              after their loved ones, and get discovered by people who need you.
            </p>
            <Link href="/signup" className="mt-7 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white hover:bg-emerald-400">
              Join as a provider
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["Show your location", "Tell families the counties and areas you serve."],
              ["Describe your care", "Explain your services and how you care for people."],
              ["Build trust", "Verified providers stand out to families."],
              ["Get found", "Families search by county and the care they need."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-xl bg-white/10 p-5">
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm text-blue-100">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-3xl font-bold text-blue-950">Frequently asked questions</h2>
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900">
                  {f.q}
                  <span className="ml-4 text-xl text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-blue-900 to-emerald-700 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Give your parents the care they deserve</h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-50">
            Create your free account today and bring peace of mind home.
          </p>
          <Link href="/signup" className="mt-7 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-900 hover:bg-blue-50">
            Get started
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row">
          <Logo />
          <p>Caring Beyond Distance</p>
          <p>&copy; {new Date().getFullYear()} Tunza Mzazi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
