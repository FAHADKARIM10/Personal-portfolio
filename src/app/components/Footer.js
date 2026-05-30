export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-xs font-mono text-zinc-600">
          © {new Date().getFullYear()} Fahad Karim. All rights reserved.
        </span>
        <span className="text-xs font-mono text-zinc-700">
          Built with Next.js & Tailwind CSS
        </span>
      </div>
    </footer>
  );
}
