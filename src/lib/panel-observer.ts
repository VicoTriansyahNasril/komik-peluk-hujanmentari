/**
 * Pantau panel mana yang sedang terlihat (atribut `data-panel="N"`).
 * @returns fungsi untuk berhenti memantau
 */
export function amatiPanel(
  elemen: readonly Element[],
  onUbah: (terlihat: ReadonlySet<number>) => void,
): () => void {
  const terlihat = new Set<number>();
  const observer = new IntersectionObserver(
    (entri) => {
      for (const e of entri) {
        const nomor = Number((e.target as HTMLElement).dataset['panel']);
        if (e.isIntersecting) terlihat.add(nomor);
        else terlihat.delete(nomor);
      }
      onUbah(new Set(terlihat));
    },
    { rootMargin: '-8% 0px -8% 0px', threshold: 0 },
  );
  for (const el of elemen) observer.observe(el);
  return () => observer.disconnect();
}
