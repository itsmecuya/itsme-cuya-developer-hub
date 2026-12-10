import { ArrowLeft } from 'lucide-react';
import { Link } from '../lib/router';

interface NotFoundPageProps {
  path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="border-t border-b border-[#1F212D] py-12">
        <p className="font-mono text-xs text-[#8B5CF6]">404 · Route Not Found</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#A1A1AA]">
          The requested path <span className="font-mono text-[#F5F5F7]">{path}</span> does not match an active route in the ITSME CUYA Developer Hub.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center border border-[#272937] bg-[#13141C] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3A3D52]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
