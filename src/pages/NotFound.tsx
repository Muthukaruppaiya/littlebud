import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Blobs } from '../components/ui';
import { BudMark } from '../components/Icons';

export function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-5 pt-28 text-center">
      <Seo title="Page not found" description="This page could not be found." noindex />
      <Blobs />
      <div className="relative">
        <BudMark className="mx-auto h-24 w-24 animate-wiggle" />
        <p className="mt-6 font-hand text-3xl text-blush-500">oops, this little bud wandered off…</p>
        <h1 className="mt-2 text-6xl font-medium sm:text-7xl">404</h1>
        <p className="mx-auto mt-4 max-w-md text-cocoa-500">The page you’re looking for doesn’t exist. Let’s get you back somewhere cosy.</p>
        <Link to="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
