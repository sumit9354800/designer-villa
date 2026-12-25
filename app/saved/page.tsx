import type {Metadata} from 'next';
import {Saved} from '@/components/Lists';
import {Screen} from '@/components/Screen';

export const metadata: Metadata = {title: 'Saved'};

export default function Page() {
  return <Screen><Saved /></Screen>;
}
