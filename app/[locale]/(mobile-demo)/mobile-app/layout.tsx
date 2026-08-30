interface MobileDemoLayoutProps {
  children: React.ReactNode;
}

export default function MobileDemoLayout({ children }: MobileDemoLayoutProps) {
  return <main className="min-h-svh overflow-x-clip bg-cream">{children}</main>;
}
