import { redirect } from 'next/navigation';

/** Unknown addresses go to the home page, as before. */
export default function NotFound() {
  redirect('/');
}
