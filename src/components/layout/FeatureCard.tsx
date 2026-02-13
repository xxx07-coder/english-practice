import Link from 'next/link';

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export default function FeatureCard({ title, description, href, icon }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light text-2xl">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary">
        {title}
      </h3>
      <p className="text-text-light leading-relaxed">{description}</p>
      <span className="mt-auto text-sm font-medium text-primary">
        Get started &rarr;
      </span>
    </Link>
  );
}
