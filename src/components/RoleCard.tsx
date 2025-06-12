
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
      "bg-card/80 backdrop-blur-sm", // Added for better appearance over an image
      className
    )}>
      <CardHeader className="items-center text-center">
        <div className="p-3 rounded-full bg-primary/10 mb-3">
          <Icon className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button asChild size="lg" className="w-full">
          <Link href={link}>
            Select Role <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
