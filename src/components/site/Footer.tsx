export function Footer() {
  return (
    <footer className="border-t border-soft mt-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-[72px] py-10 md:py-14 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-bold text-cream">EL MAAROUFY YOUNESS</div>
          <div className="text-sm text-muted-soft mt-1">Designer graphique junior / Infographie prépresse</div>
          <div className="text-sm text-muted-soft">Béni Mellal, Maroc</div>
        </div>
        <nav aria-label="Navigation de pied de page" className="flex flex-wrap gap-5 md:justify-center text-sm text-cream/80">
          <a href="/#home" className="hover:text-[color:var(--lime)]">Accueil</a>
          <a href="/#about" className="hover:text-[color:var(--lime)]">À propos</a>
          <a href="/#works" className="hover:text-[color:var(--lime)]">Projets</a>
          <a href="/contact" className="hover:text-[color:var(--lime)]">Contact</a>
        </nav>
        <div className="text-sm text-muted-soft md:text-right">© 2026 EL MAAROUFY YOUNESS. Tous droits réservés.</div>
      </div>
    </footer>
  );
}
