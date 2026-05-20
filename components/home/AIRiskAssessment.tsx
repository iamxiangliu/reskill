"use client";

import { useState } from "react";

interface RiskResult {
  label: string;
  risk: number;
  skills: string[];
}

const professions: Record<string, RiskResult> = {
  accountant: {
    label: "Financial Analyst / Accountant",
    risk: 87,
    skills: ["Ethical advisory", "Client relationship management", "Regulatory navigation", "Complex judgment under uncertainty"],
  },
  marketing: {
    label: "Marketing Professional",
    risk: 79,
    skills: ["Emotional storytelling", "Cultural intelligence", "Live event facilitation", "Community building"],
  },
  "data-analyst": {
    label: "Data Analyst",
    risk: 84,
    skills: ["Strategic interpretation", "Stakeholder communication", "Ethical oversight", "Domain expertise"],
  },
  "software-engineer": {
    label: "Software Engineer",
    risk: 41,
    skills: ["Human-AI system design", "Ethical oversight", "Cross-disciplinary integration", "Creative architecture"],
  },
  teacher: {
    label: "Educator / Teacher",
    risk: 33,
    skills: ["Mentorship at scale", "Emotional attunement", "Adaptive curriculum design", "Student advocacy"],
  },
  nurse: {
    label: "Nurse / Healthcare Worker",
    risk: 18,
    skills: ["Physical caregiving", "Emotional presence", "Bedside judgment", "Crisis intervention"],
  },
  designer: {
    label: "Graphic / UX Designer",
    risk: 68,
    skills: ["Conceptual direction", "Client empathy", "Cultural context", "Hands-on prototyping"],
  },
  writer: {
    label: "Writer / Content Creator",
    risk: 82,
    skills: ["Original research", "Source relationship building", "Editorial judgment", "Investigative reporting"],
  },
  lawyer: {
    label: "Legal Professional",
    risk: 64,
    skills: ["Courtroom advocacy", "Ethical judgment", "Client counseling", "Negotiation strategy"],
  },
  manager: {
    label: "Manager / Team Lead",
    risk: 47,
    skills: ["Human motivation", "Conflict resolution", "Organizational culture", "Strategic vision"],
  },
};

function getRiskColor(risk: number) {
  if (risk >= 70) return { bar: "bg-risk-high", text: "text-risk-high", bg: "bg-risk-high-bg", label: "High Risk" };
  if (risk >= 40) return { bar: "bg-risk-mid", text: "text-risk-mid", bg: "bg-risk-mid-bg", label: "Moderate Risk" };
  return { bar: "bg-risk-low", text: "text-risk-low", bg: "bg-risk-low-bg", label: "Lower Risk" };
}

export default function AIRiskAssessment() {
  const [profession, setProfession] = useState("");
  const [result, setResult] = useState<RiskResult | null>(null);
  const [assessed, setAssessed] = useState(false);

  function handleAssess() {
    if (!profession) return;
    const found = professions[profession];
    setResult(found ?? {
      label: "Your Profession",
      risk: 73,
      skills: ["Emotional intelligence", "Ethical reasoning", "In-person leadership", "Complex problem-solving"],
    });
    setAssessed(true);
  }

  const colors = result ? getRiskColor(result.risk) : null;

  return (
    <section id="assessment" className="bg-surface-50 border-y border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-3">
            Free Tool
          </p>
          <h2 className="text-3xl font-bold text-surface-800 mb-3">
            Is Your Career Safe?
          </h2>
          <p className="text-surface-600">
            Get your personalized AI displacement risk score in 30 seconds.
            Based on live labor market data and automation research.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          {!assessed ? (
            <div className="bg-white rounded-2xl border border-surface-200 p-8 shadow-sm">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-surface-800 mb-1.5">
                    What is your current profession?
                  </label>
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full px-3 py-2.5 border border-surface-200 rounded-lg text-sm text-surface-800 focus:outline-none focus:border-brand-blue bg-white"
                  >
                    <option value="">Select your profession…</option>
                    <option value="accountant">Financial Analyst / Accountant</option>
                    <option value="marketing">Marketing Professional</option>
                    <option value="data-analyst">Data Analyst</option>
                    <option value="software-engineer">Software Engineer</option>
                    <option value="teacher">Educator / Teacher</option>
                    <option value="nurse">Nurse / Healthcare Worker</option>
                    <option value="designer">Graphic / UX Designer</option>
                    <option value="writer">Writer / Content Creator</option>
                    <option value="lawyer">Legal Professional</option>
                    <option value="manager">Manager / Team Lead</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleAssess}
                disabled={!profession}
                className="w-full py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Assess My Risk
              </button>

              <p className="text-xs text-surface-400 text-center mt-3">
                No account required · Results are illustrative
              </p>
            </div>
          ) : (
            result && colors && (
              <div className={`bg-white rounded-2xl border border-surface-200 p-8 shadow-sm`}>
                <div className="mb-6">
                  <p className="text-sm text-surface-400 mb-1">{result.label}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-surface-400 mb-3">
                    AI Replacement Risk
                  </p>

                  {/* Risk bar */}
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex-1 bg-surface-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full ${colors.bar} transition-all duration-700`}
                        style={{ width: `${result.risk}%` }}
                      />
                    </div>
                    <span className={`text-2xl font-bold ${colors.text} w-14 text-right`}>
                      {result.risk}%
                    </span>
                  </div>
                  <p className={`text-sm font-semibold ${colors.text}`}>
                    {colors.label}
                  </p>
                </div>

                <div className={`rounded-lg ${colors.bg} p-4 mb-6`}>
                  <p className="text-xs font-semibold text-surface-600 uppercase tracking-wider mb-3">
                    Recommended Human Skills
                  </p>
                  <ul className="space-y-1.5">
                    {result.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-sm text-surface-700">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors.bar}`} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <a
                    href="/category/career-transition"
                    className="flex-1 text-center py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors"
                  >
                    View Reskilling Pathways
                  </a>
                  <button
                    onClick={() => { setAssessed(false); setProfession(""); setResult(null); }}
                    className="px-4 py-2.5 border border-surface-200 text-sm text-surface-600 rounded-lg hover:bg-surface-100 transition-colors"
                  >
                    Reassess
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
