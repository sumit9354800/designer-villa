import type {Metadata} from 'next';
import {Shop} from '@/components/Shop';
import {Screen} from '@/components/Screen';

export const metadata: Metadata = {title: 'All outfits'};

export default function Page() {
  return <Screen><Shop /></Screen>;
}
