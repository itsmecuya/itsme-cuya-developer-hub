import { ArrowLeft } from 'lucide-react';
import { Link } from '../lib/router';

interface NotFoundPageProps {
  path: string;
}

export function NotFoundPage({ path }: NotFoundPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="border border-[#1F212D] bg-[#13141C] p-8 sm:p-10">
        <p className="font-mono text-xs text-[#8B5CF6]">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">
          The requested path <span className="font-mono text-[#F5F5F7]">{path}</span> does not match an active route in the ITSME CUYA Developer Hub.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7C3AED]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center border border-[#272937] bg-[#0B0B10] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#3A3D52]"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
