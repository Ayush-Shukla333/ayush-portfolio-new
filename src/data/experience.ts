/**
 * ─────────────────────────────────────────────────────────────
 *  ADD YOUR WORK EXPERIENCE HERE
 * ─────────────────────────────────────────────────────────────
 *  The "Experience" section on the portfolio is rendered from this
 *  array. While it is empty, a friendly placeholder is shown.
 *
 *  To add an entry, copy the template below, paste it inside the
 *  array, and fill in your details. Newest first is recommended.
 *
 *  {
 *    company: "Company Name",
 *    role: "Software Engineer Intern",
 *    type: "Internship",                // Full-time | Internship | Freelance | Open Source ...
 *    location: "Remote",                // optional
 *    period: "Jun 2025 — Aug 2025",     // or "Jun 2025 — Present"
 *    current: false,                    // true shows a "Current" badge
 *    logo: "/company-logo.png",         // optional, put the file in /public
 *    link: "https://company.com",       // optional
 *    points: [
 *      "Built X using React and Node.js which improved Y by Z%.",
 *      "Collaborated with the team to ship feature A.",
 *    ],
 *    tech: ["React", "Node.js", "MongoDB"],
 *  },
 */

export type Experience = {
  company: string;
  role: string;
  type?: string;
  location?: string;
  period: string;
  current?: boolean;
  logo?: string;
  link?: string;
  points: string[];
  tech?: string[];
};

export const experiences: Experience[] = [
  // Add your experience entries here 👇
];
