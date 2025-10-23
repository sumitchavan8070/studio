import { SidebarTrigger } from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
      <SidebarTrigger />
      <div className="flex items-center gap-2">
        <Icons.Gamepad className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold font-headline text-foreground">
          ProGamer Hub
        </h1>
      </div>
    </header>
  );
}
