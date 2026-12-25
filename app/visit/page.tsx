import type {Metadata} from 'next';
import {Visit} from '@/components/Visit';
import {Screen} from '@/components/Screen';

export const metadata: Metadata = {title: 'Visit the shop'};

export default function Page() {
  return <Screen><Visit /></Screen>;
}
