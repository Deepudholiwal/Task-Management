import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AvatarPrimitive.Root className={cn("flex h-8 w-8 items-center justify-center rounded-full bg-muted", className)}>
      <AvatarPrimitive.Fallback className="text-xs font-semibold text-muted-foreground">{initials}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
