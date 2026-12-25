import type {Metadata} from 'next';
import {Bag} from '@/components/Lists';
import {Screen} from '@/components/Screen';

export const metadata: Metadata = {title: 'Bag'};

export default function Page() {
  return <Screen><Bag /></Screen>;
}
