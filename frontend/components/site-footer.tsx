import Link from "next/link";

const linkColumns = [
  [
    { label: "About", href: "/about" },
    { label: "Privacy", href: "/privacy" },
  ],
  [
    { label: "Terms", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-brand-cream">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-base font-semibold text-brand-forest">
            GreenQuest
          </p>
          <p className="mt-2 text-sm text-brand-forest/60">
            © 2024 GreenQuest Ghana. Empowering sustainable action.
          </p>
        </div>

        <div className="flex gap-16 text-sm">
          {linkColumns.map((column, i) => (
            <ul key={i} className="flex flex-col gap-2">
              {column.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-forest/80 underline decoration-brand-forest/30 underline-offset-4 transition-colors hover:text-brand-forest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
}
