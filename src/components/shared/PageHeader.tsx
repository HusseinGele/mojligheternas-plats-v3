import React from 'react';

type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="bg-secondary py-12 md:py-16 text-center">
      <div className="container">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-primary font-headline">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
