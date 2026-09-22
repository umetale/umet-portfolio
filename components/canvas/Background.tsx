export default function Background() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-8 py-6 font-mono text-[11px] text-inkSoft sm:px-14 md:px-20">
      <span>© {new Date().getFullYear()} Umet Ale.</span>
      <span>Built with ❤️, Love and Appreciation for Figma</span>
    </div>
  );
}
