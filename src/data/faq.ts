import { SITE } from "../config/site";

export interface FAQItem {
  /** Used as the anchor, for example /faq/#feedback. */
  id?: string;
  q: string;
  /** Plain text. Used for the FAQPage structured data and as the visible answer. */
  a: string;
  /** Optional rich HTML shown instead of `a` (lists, links). Keep it equivalent to `a`. */
  body?: string;
  cta?: { label: string; href: string };
}

// One list feeds the home FAQ, the /faq page and the FAQPage structured data.
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-does-it-do",
    q: "What does this tool do?",
    a: "Bank PDF to Sheet reads your bank statement PDF, extracts the transaction lines and converts them into structured rows. You can copy the result as TSV and paste it into Excel or Google Sheets without typing each transaction by hand.",
  },
  {
    id: "how-to-use",
    q: "How do I convert a bank statement PDF to a spreadsheet?",
    a: "Upload your PDF statement, review the parsed transactions in the table, copy the TSV output and paste it into your spreadsheet. Do a quick check of dates and amounts before using the data.",
    body: `<ol>
<li><strong>Upload</strong> your PDF statement with the file picker.</li>
<li><strong>Review</strong> the parsed transactions in the table.</li>
<li><strong>Copy</strong> the generated TSV output and paste it into your spreadsheet.</li>
<li><strong>Check</strong> the result before analysis, especially dates and amounts.</li>
</ol>
<video controls preload="metadata" playsinline class="aspect-video w-full rounded-2xl border border-line bg-black">
<source src="/videos/how-do-i-use-it.mp4" type="video/mp4" />
Your browser does not support the video tag.
</video>`,
  },
  {
    id: "supported-banks",
    q: "Which banks are supported?",
    a: "Parsing is currently tuned for ABN AMRO statement layouts. ING, Rabobank, ASN Bank and bunq are listed in the interface but are not supported yet.",
  },
  {
    id: "safe",
    q: "Is it safe to use with my bank statement?",
    a: "Yes. Your PDF is processed locally in your browser and is never submitted to a server. There is no account, no upload and no ads, and the tool is free. The only thing loaded from the internet is the PDF reading library (pdf.js), which is code and does not contain your data. You can confirm in your browser's network tab that no request carries your file.",
    body: `<p>Yes. Your PDF is <strong>processed locally in your browser</strong> and is <strong>never submitted</strong> to a server. There is no account, no upload and no ads, and the tool is free.</p>
<ul>
<li>Your statement stays on your device, in the browser tab, and is gone when you close it.</li>
<li>The only thing loaded from the internet is the PDF reading library (pdf.js). That is code and does not contain your data.</li>
<li>You can confirm it yourself: open your browser's network tab, upload a statement, and check that no request carries your file.</li>
</ul>`,
  },
  {
    id: "free-and-private",
    q: "Are my files uploaded to a server?",
    a: "No. Parsing happens locally in your browser, with a local-first workflow, so your statement file stays on your device and is never submitted. The video shows what that looks like.",
    body: `<p>No. Parsing happens locally in your browser, with a local-first workflow, so your statement file stays on your device and is never submitted. The video shows what that looks like.</p>
<video controls preload="metadata" playsinline class="aspect-video w-full rounded-2xl border border-line bg-black">
<source src="/videos/are-my-files-uploaded-to-a-server.mp4" type="video/mp4" />
Your browser does not support the video tag.
</video>`,
  },
  {
    id: "review-output",
    q: "Do I still need to review the output?",
    a: "Yes. Parser rules can be affected by bank layout changes or uncommon transaction formats, so do a quick check of dates and amounts before using the data for budgeting or analysis. This is recommended for any parser tool.",
  },
  {
    id: "why-tsv",
    q: "Why export as TSV instead of CSV?",
    a: "TSV separates columns with tabs. Transaction descriptions often contain commas, so TSV reduces broken column splits when pasting into Excel or Google Sheets.",
  },
  {
    id: "feedback",
    q: "How do I send feedback or report a bug?",
    a: "Your feedback helps improve the tool. Report a bug, suggest a bank to support, or share how you use it, by email or by opening an issue on GitHub.",
    body: `<p>Your feedback helps improve the tool. Report a bug, suggest a bank to support, or share how you use it.</p>
<p>Reach out by <a href="${SITE.links.email}">email</a> or open an issue on <a href="${SITE.links.issues}" target="_blank" rel="noopener">GitHub</a>.</p>`,
    cta: { label: "Open GitHub Issues", href: SITE.links.issues },
  },
  {
    id: "support",
    q: "How can I support this project?",
    a: "I maintain this tool on my own, in my spare time, with the goal of keeping it free and without ads. If it saved you time, you can buy me a coffee.",
    cta: { label: "Buy me a coffee", href: SITE.links.coffee },
  },
];
