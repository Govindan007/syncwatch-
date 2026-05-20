import type { PropsWithChildren } from 'react';

interface PageContainerProps extends PropsWithChildren {
  className?: string;
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <section className={`mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16 ${className}`}>
      {children}
    </section>
  );
}
