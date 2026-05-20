import { Link } from 'react-router-dom';

import { PageContainer } from '../layouts/PageContainer';

export function NotFoundPage() {
  return (
    <PageContainer className="flex min-h-[calc(100vh-4rem)] items-center justify-center text-center">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Page not found</h1>
        <Link
          className="mt-6 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200"
          to="/"
        >
          Return home
        </Link>
      </div>
    </PageContainer>
  );
}
