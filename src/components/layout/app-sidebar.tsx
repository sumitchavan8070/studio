import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { gameCategories } from '@/lib/games';
import { Separator } from '@/components/ui/separator';

type AppSidebarProps = {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
};

export default function AppSidebar({
  activeCategory,
  setActiveCategory,
}: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.Gamepad className="size-8 text-primary" />
          <h2 className="text-xl font-bold font-headline text-foreground">
            ProGamer Hub
          </h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {gameCategories.map((category) => (
            <SidebarMenuItem key={category.id}>
              <SidebarMenuButton
                onClick={() => setActiveCategory(category.id)}
                isActive={activeCategory === category.id}
                tooltip={{ children: category.name, side: 'right' }}
              >
                <category.icon className="size-5" />
                <span>{category.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <p className="px-2 text-xs text-muted-foreground">© 2024 ProGamer Hub</p>
      </SidebarFooter>
    </Sidebar>
  );
}
