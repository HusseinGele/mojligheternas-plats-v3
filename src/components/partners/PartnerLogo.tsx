import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import type { Partner } from '@/lib/definitions';

type PartnerLogoProps = {
  partner: Partner;
};

export function PartnerLogo({ partner }: PartnerLogoProps) {
  return (
    <Card className="p-6 flex justify-center items-center h-40 bg-card hover:bg-muted transition-colors duration-300">
      <Link href={partner.website} target="_blank" rel="noopener noreferrer" className="h-full w-full relative">
        <Image
          src={partner.logoUrl}
          alt={`${partner.name} logo`}
          fill
          className="object-contain"
          data-ai-hint="company logo"
        />
        <span className="sr-only">{partner.name}</span>
      </Link>
    </Card>
  );
}
