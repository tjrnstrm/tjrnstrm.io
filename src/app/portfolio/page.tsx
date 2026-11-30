import type { Metadata } from 'next';
import { PortfolioPage } from '../../views/PortfolioPage';

export const metadata: Metadata = { title: 'Portfolio' };

export default function Page() {
  return <PortfolioPage />;
}
