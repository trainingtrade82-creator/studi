"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { FlameIcon } from "@/components/icons";

interface ContentSwitcherProps {
  isSpicy: boolean;
  onToggle: (checked: boolean) => void;
}

export default function ContentSwitcher({ isSpicy, onToggle }: ContentSwitcherProps) {
  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="spicy-mode" className="text-sm text-muted-foreground">
        Standard
      </Label>
      <Switch
        id="spicy-mode"
        checked={isSpicy}
        onCheckedChange={onToggle}
        aria-label="Toggle spicy content"
      />
      <Label htmlFor="spicy-mode" className="flex items-center gap-1 text-sm font-semibold text-primary">
        Spicy <FlameIcon className="w-4 h-4" />
      </Label>
    </div>
  );
}
