// Everything that changes from one site to the next lives in this file.
// Shared with the other tool sites through the site-template repo.

export const SITE = {
  name: "Bank PDF to Sheet",
  url: "https://bankpdftosheet.ryanalvita.com", // no trailing slash
  title: "Bank PDF to Sheet: Convert ABN AMRO PDF to Excel",
  description:
    "Free bank statement PDF to spreadsheet converter. Turn ABN AMRO statement PDFs into transactions you can paste into Excel or Google Sheets. Runs in your browser, nothing is uploaded.",

  // The single number that sets the accent color of the whole site (OKLCH hue, 0 to 360).
  // 317 = purple (portfolio), 250 = blue (Windrose), 155 = green (Bank PDF to Sheet).
  accentHue: 155,

  // Main navigation, left to right. "More tools" and the theme toggle are added by the header.
  // Add a link such as { label: "Log", href: "/log/" } when the tool lives on its own page.
  nav: [
    { label: "Home", href: "/" },
    { label: "FAQ", href: "/faq/" },
  ],

  hero: {
    eyebrow: "",
    headlineBefore: "",
    headlineHighlight: "Bank PDF to Sheet",
    headlineAfter: " Converter",
    subtitle:
      "Turn a bank statement PDF into rows for Excel or Google Sheets. Free and safe: it runs in your browser and your file is never submitted.",
    primaryCta: { label: "Convert a statement", href: "#tool" },
    secondaryCta: { label: "Read the FAQ", href: "/faq/" },
  },

  author: {
    name: "Ryan Alvita",
    url: "https://ryanalvita.com",
  },

  links: {
    issues: "https://github.com/ryanalvita/bank-statement-parser/issues",
    coffee: "https://buymeacoffee.com/ryanalvita",
    email: "mailto:ryanalvita@gmail.com",
  },
};

// Every tool you build. The "More tools" menu and the footer list the
// others automatically, and skip the one whose URL matches SITE.url.
export const TOOLS = [
  {
    name: "Windrose",
    href: "https://windrose.ryanalvita.com",
    description: "Wind rose plot generator from CSV",
  },
  {
    name: "Bank PDF to Sheet",
    href: "https://bankpdftosheet.ryanalvita.com",
    description: "PDF statements to spreadsheet",
  },
  {
    name: "Blood Test Log",
    href: "https://bloodtest.ryanalvita.com",
    description: "Track glucose, cholesterol and uric acid",
  },
  {
    name: "Appendix",
    href: "https://appendix.ryanalvita.com",
    description: "Images to a captioned MS Word appendix",
  },
  {
    name: "Pilih SMA",
    href: "https://pilihsma.ryanalvita.com",
    description: "Explore and compare SMA data",
  },
];

export const otherTools = TOOLS.filter(
  (t) => new URL(t.href).origin !== new URL(SITE.url).origin,
);
