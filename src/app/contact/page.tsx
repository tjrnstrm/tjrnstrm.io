import type { Metadata } from 'next';
import { Contact } from '../../views/Contact';

export const metadata: Metadata = { title: 'Tell me what to build' };

export default function Page() {
  return <Contact />;
}
