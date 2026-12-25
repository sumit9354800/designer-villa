'use client';

import {usePathname} from 'next/navigation';
import {createContext, useContext, useEffect, useRef, useState, type ReactNode} from 'react';
import {NO_SIZE, findOutfit, type CartItem, type OutfitItem} from '@/data/boutique';
import {useTrackHistory} from './history';

const CART_KEY = 'dv_demo_cart_v1';
const SAVED_KEY = 'dv_demo_saved_v1';

function read<T>(key: string): T[] {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the bag still works until the page closes.
  }
}

interface Store {
  /** False until the bag and saved list have been read from this browser */
  ready: boolean;
  cart: CartItem[];
  saved: string[];
  bagCount: number;
  toast: {text: string; href?: string; link?: string} | null;
  query: string;
  sort: string;
  setQuery: (query: string) => void;
  setSort: (sort: string) => void;
  addToBag: (item: OutfitItem, size?: string) => void;
  changeQty: (id: string, size: string, by: number) => void;
  toggleSaved: (item: OutfitItem) => void;
}

const Context = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error('StoreProvider is missing');
  return store;
}

export function StoreProvider({children}: {children: ReactNode}) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [toast, setToast] = useState<Store['toast']>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const timer = useRef(0);
  const pathname = usePathname();
  useTrackHistory();

  useEffect(() => {
    setCart(read<CartItem>(CART_KEY).filter((c) => findOutfit(c.productId)));
    setSaved(read<string>(SAVED_KEY).filter(findOutfit));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) write(CART_KEY, cart);
  }, [ready, cart]);
  useEffect(() => {
    if (ready) write(SAVED_KEY, saved);
  }, [ready, saved]);

  // A search survives opening an outfit and coming back, but not leaving the shop
  useEffect(() => {
    if (!/^\/(shop|colour|search|outfit)/.test(pathname)) setQuery('');
  }, [pathname]);

  const say = (next: Store['toast']) => {
    window.clearTimeout(timer.current);
    setToast(next);
    timer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const addToBag = (item: OutfitItem, size = item.sizes[0] ?? NO_SIZE) => {
    setCart((prev) =>
      prev.some((c) => c.productId === item.id && c.size === size)
        ? prev.map((c) => (c.productId === item.id && c.size === size ? {...c, quantity: c.quantity + 1} : c))
        : [...prev, {productId: item.id, size, quantity: 1}]
    );
    say({text: 'Added to bag', href: '/bag', link: 'View bag'});
  };

  const changeQty = (id: string, size: string, by: number) =>
    setCart((prev) =>
      prev
        .map((c) => (c.productId === id && c.size === size ? {...c, quantity: c.quantity + by} : c))
        .filter((c) => c.quantity > 0)
    );

  const toggleSaved = (item: OutfitItem) => {
    const had = saved.includes(item.id);
    setSaved(had ? saved.filter((id) => id !== item.id) : [item.id, ...saved]);
    say(had ? {text: 'Removed from saved'} : {text: 'Saved', href: '/saved', link: 'View saved'});
  };

  const bagCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  return (
    <Context.Provider
      value={{ready, cart, saved, bagCount, toast, query, sort, setQuery, setSort, addToBag, changeQty, toggleSaved}}
    >
      {children}
    </Context.Provider>
  );
}
