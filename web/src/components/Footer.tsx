export function Footer() {
  return (
    <footer className="bg-background px-9 py-4 text-center max-sm:pb-20 text-[11px] text-dim">
      <p>Copyright &copy; 2026 Kohei Morita</p>
      <p>
        Font: PlemolJP, Copyright &copy; 2021 Yuko OTAWARA (
        <a
          href="/licenses/PlemolJP-OFL.txt"
          className="underline underline-offset-2 hover:text-foreground"
        >
          SIL OFL 1.1
        </a>
        )
      </p>
    </footer>
  );
}
