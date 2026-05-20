import Link from "next/link";

const footerLinks = {
  "Explore Careers": [
    { label: "Career Survival Guide", href: "/category/career-survival" },
    { label: "Emerging Roles", href: "/category/emerging-roles" },
    { label: "AI Landscape", href: "/category/ai-landscape" },
    { label: "Career Transition", href: "/category/career-transition" },
  ],
  "Tools & Resources": [
    { label: "AI Risk Assessment", href: "/#assessment" },
    { label: "Reskilling Pathways", href: "#" },
    { label: "Skill Gap Analyzer", href: "#" },
    { label: "Career Roadmaps", href: "#" },
  ],
  Company: [
    { label: "About ReSkill", href: "#" },
    { label: "Our Methodology", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Press", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface-800 text-white mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              ReSkill
            </Link>
            <p className="mt-3 text-sm text-surface-400 max-w-xs leading-relaxed">
              Preparing humans for the AI economy since 2031. Career guidance,
              risk assessments, and reskilling pathways for 2.3M+ workers
              worldwide.
            </p>
            <p className="mt-4 text-xs text-surface-400">
              © {new Date().getFullYear()} ReSkill Inc. All rights reserved.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-4">
                {section}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-surface-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-surface-600 text-xs text-surface-400 flex flex-col sm:flex-row justify-between gap-2">
          <span>
            ReSkill is an educational imitation project. All content is
            fictional and for academic purposes.
          </span>
          <span>Simulated year: 2038</span>
        </div>
      </div>
    </footer>
  );
}
