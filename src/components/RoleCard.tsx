
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  className?: string;
}

export function RoleCard({ icon: Icon, title, description, link, className }: RoleCardProps) {
  return (
    <Card className={cn(
      "shadow-lg hover:shadow-xl transition-all duration-300 ease-out hover:scale-105",
      "bg-card/80 backdrop-blur-sm flex flex-col", // Added flex flex-col for consistent button placement
      className
    )}>
      <CardHeader className="items-center text-center pb-4">
        <div className="p-2 sm:p-3 rounded-full bg-primary/10 mb-2 sm:mb-3">
          <Icon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
        </div>
        <CardTitle className="font-headline text-xl sm:text-2xl">{title}</CardTitle>
        <CardDescription className="text-sm sm:text-base leading-relaxed">{description}</CardDescription>
      </CardHeader>
      <CardContent className="text-center mt-auto pt-0"> {/* mt-auto to push button to bottom */}
        <Button asChild size="lg" className="w-full text-sm sm:text-base">
          <Link href={link}>
            Select Role <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
