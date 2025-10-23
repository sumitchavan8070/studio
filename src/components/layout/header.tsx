import { SidebarTrigger } from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Input } from '@/components/ui/input';

type HeaderProps = {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
};

export default function Header({ searchTerm, setSearchTerm }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm">
      <SidebarTrigger className="md:hidden" />
      <div className="flex items-center gap-2 md:hidden">
        <Icons.Gamepad className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold font-headline text-foreground">
          ProGamer Hub
        </h1>
      </div>
      <div className="relative ml-auto flex-1 md:grow-0">
        <Icons.Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for games..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
        />
      </div>
    </header>
  );
}
