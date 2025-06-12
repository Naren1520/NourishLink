
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Volunteer Dashboard | Food Linker',
  description: 'Collect and distribute food donations.',
};

export default function VolunteerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
