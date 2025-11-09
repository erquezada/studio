import { Library } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.ComponentProps<typeof Library>) {
  return <Library className={cn("size-8 text-sidebar-primary", className)} {...props} />;
}
