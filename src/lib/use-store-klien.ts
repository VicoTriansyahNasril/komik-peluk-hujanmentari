import { useStore } from '@nanostores/preact';
import type { ReadableAtom } from 'nanostores';
import { useEffect, useState } from 'preact/hooks';

/**
 * Nilai store yang aman untuk hidrasi: render pertama memakai `bawaan` (sama dengan HTML statis),
 * baru setelah terpasang memakai nilai sebenarnya dari localStorage.
 */
export function useStoreKlien<T>(store: ReadableAtom<T>, bawaan: T): T {
  const nilai = useStore(store);
  const [terpasang, setTerpasang] = useState(false);
  useEffect(() => setTerpasang(true), []);
  return terpasang ? nilai : bawaan;
}
