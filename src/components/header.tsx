import ContentSwitcher from "@/components/content-switcher";
import { FlameIcon } from "@/components/icons";

interface HeaderProps {
  isSpicy: boolean;
  onToggle: (checked: boolean) => void;
}

export default function Header({ isSpicy, onToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center gap-2">
          <FlameIcon className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">RoastMySkills</span>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <ContentSwitcher isSpicy={isSpicy} onToggle={onToggle} />
        </div>
      </div>
    </header>
  );
}
