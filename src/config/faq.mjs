// Plain-text FAQ used for FAQPage JSON-LD. Keep in sync with src/components/FAQSection.astro.
export const FAQ_ITEMS = [
	{
		q: "What does this tool do?",
		a: "Bank Statement Parser reads your statement PDF, extracts the transaction lines and converts them into structured rows. You can copy the result as TSV and paste it into your spreadsheet.",
	},
	{
		q: "Which bank is currently supported?",
		a: "Parsing is currently tuned for ABN AMRO statement layouts. Other banks are listed in the interface but are not supported yet.",
	},
	{
		q: "Are my files uploaded to a server?",
		a: "No. Parsing happens locally in your browser during normal use, so your statement file stays on your device.",
	},
	{
		q: "Do I still need to review the output?",
		a: "Yes. Parser rules can be affected by bank layout changes or uncommon transaction formats, so do a quick check of dates and amounts before using the data.",
	},
	{
		q: "Why export as TSV instead of CSV?",
		a: "TSV separates columns with tabs. Transaction descriptions often contain commas, so TSV reduces broken column splits when pasting into spreadsheet tools.",
	},
];
