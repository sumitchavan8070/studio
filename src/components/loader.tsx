import { cn } from '@/lib/utils';
import { Icons } from './icons';

type LoaderProps = {
  className?: string;
  text?: string;
};

export function Loader({ className, text }: LoaderProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-8', className)}>
      <Icons.Loader className="h-8 w-8 animate-spin text-primary" />
      {text && <p className="text-muted-foreground font-medium">{text}</p>}
    </div>
  );
}
