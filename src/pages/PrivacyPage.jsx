const SECTIONS = [
  [
    "What we store",
    "Your name, email address and role. If you add them: a phone number, address and photo link. We also keep the products you list and the imports you request.",
  ],
  [
    "Who sees it",
    "Your name appears on products you list. When you request an import, that product's exporter sees your name and email so they can arrange payment and delivery. Your phone number and address are not shown to other people.",
  ],
  [
    "Who handles it for us",
    "Google Firebase handles sign-in and passwords; we never see your password. The database is MongoDB Atlas, and the site runs on Vercel. Product photos load from the websites that host them, and those sites can see your IP address.",
  ],
  [
    "In your browser",
    "We keep you signed in and remember your light or dark theme. There are no advertising or tracking cookies.",
  ],
  [
    "How long we keep it",
    "Notifications are deleted after 30 days. Everything else stays until it is deleted.",
  ],
];

export default function PrivacyPage() {
  return (
    <main className="wrap page">
      <title>Privacy | ImportHub</title>
      <h1 className="title">Privacy</h1>
      <div className="mt-8 max-w-prose space-y-8">
        {SECTIONS.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="text-xl">{heading}</h2>
            <p className="mt-2">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
