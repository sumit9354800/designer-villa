import Link from 'next/link';
import {Screen} from '@/components/Screen';

export default function NotFound() {
  return (
    <Screen>
      <div className="wrap flex min-h-[60svh] flex-col items-center justify-center text-center">
        <h1 className="text-[25px] lg:text-[44px]">This page is not here</h1>
        <p className="mt-2 text-plum">The outfit may have sold, or the link may be old.</p>
        <Link href="/shop" className="btn btn-main mt-5">Browse outfits</Link>
      </div>
    </Screen>
  );
}
