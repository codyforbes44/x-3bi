import intelMePdf from "@/assets/assessments/intel-me-csme.pdf.asset.json";

export type Assessment = {
  slug: string;
  title: string;
  date: string; // ISO
  severity: "High risk" | "Medium risk" | "Low risk";
  summary: string;
  pdf: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
};

// Newest first is fine, but the list renders in this order.
export const assessments: Assessment[] = [
  {
    slug: "intel-management-engine-csme",
    title: "Intel Management Engine (CSME)",
    date: "2026-10-21",
    severity: "High risk",
    summary:
      "A hidden, always-on computer inside almost every Intel PC since 2008. It sits below your operating system, can't be audited, and has a history of remote-takeover bugs.",
    pdf: intelMePdf.url,
    sections: [
      {
        heading: "Executive summary",
        paragraphs: [
          "The Intel Management Engine (ME), officially the Converged Security and Management Engine (CSME), is a proprietary, autonomous subsystem present in virtually all Intel processor platforms since approximately 2008. It functions as a computer-within-a-computer, operating independently of the main CPU, BIOS, and host operating system.",
          "While it provides legitimate platform management and security functions (including Intel Active Management Technology), its closed-source nature, ultra-high privilege level, always-on operation, and unrestricted low-level access create significant architectural security risks. Multiple remote code execution vulnerabilities have been disclosed over the years. For most users, the residual risk outweighs the benefits.",
        ],
      },
      {
        heading: "Core architecture",
        bullets: [
          "Dedicated microprocessor core located inside the Platform Controller Hub (PCH).",
          "Runs a closed-source lightweight operating system based on the MINIX microkernel.",
          "Operates at Ring -3 — below the host OS (Ring 0), hypervisors (Ring -1), and System Management Mode (Ring -2).",
          "Initializes as soon as power is applied and stays active even when the system is off or sleeping, as long as it's plugged in.",
        ],
      },
      {
        heading: "Primary functions",
        bullets: [
          "Low-level platform initialization and cryptographic operations.",
          "Hardware integrity features such as Intel Boot Guard.",
          "Thermal and platform monitoring.",
          "Intel Active Management Technology (AMT) — out-of-band remote management to power-cycle, re-image, or repair systems even when the OS is crashed, the drive is wiped, or the machine is powered down.",
        ],
      },
      {
        heading: "Security concerns",
        bullets: [
          "Unrestricted low-level access to memory (RAM), the display, keyboard input, and network adapters. Traffic bypasses host OS firewalls.",
          "Closed-source, largely undocumented firmware that can't be independently audited.",
          "History of remote code execution vulnerabilities. Successful exploitation can yield complete, persistent, undetectable control of the machine.",
          "Antivirus, endpoint detection, and the operating system have no visibility into Ring -3 and can't scan or stop ME-resident threats.",
        ],
      },
      {
        heading: "Ways to reduce the risk",
        paragraphs: ["Complete removal isn't possible on stock machines (the CPU refuses to boot without the ME). Practical options used by privacy-focused vendors:"],
        bullets: [
          "High Assurance Platform (HAP) bit — a hidden flag that makes the ME set up the hardware, then shut itself down. Used by vendors such as Purism and System76 alongside coreboot.",
          "Firmware stripping tools (e.g. me_cleaner) — remove most ME code while keeping the minimum needed to boot.",
        ],
      },
      {
        heading: "Our take",
        paragraphs: [
          "The Intel Management Engine is a severe, largely unnecessary risk for most users. Its always-on, high-privilege, closed-source design puts vendor and enterprise management ahead of user control, auditability, and least privilege. AMT has real value in tightly managed corporate environments, but the same capability is a hardware-level attack surface for everyone else.",
          "Until transparent, optional, auditable designs become standard, treat the ME as a permanent privileged component and apply available neutralization techniques where it's practical.",
        ],
      },
    ],
  },
];

export const assessmentBySlug = (slug: string) => assessments.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
