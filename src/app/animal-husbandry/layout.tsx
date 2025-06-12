
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Animal Husbandry Dashboard | Food Linker',
  description: 'Purchase suitable food items for animal feed.',
};

export default function AnimalHusbandryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
