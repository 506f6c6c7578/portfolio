import { Marquee } from "@/components/ui/marquee";
import { toolRows, type Tool, type ToolCategory } from "@/config/tools";

interface ToolMarqueeProps {
  categories: Record<ToolCategory, string>;
}

function ToolCard({ name, icon: Icon, category }: Omit<Tool, "category"> & { category: string }) {
  return (
    <div className="flex w-60 items-center gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary hover:bg-accent">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary-bright">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium">{name}</span>
        <span className="block truncate text-sm text-muted-foreground">{category}</span>
      </span>
    </div>
  );
}

export function ToolMarquee({ categories }: ToolMarqueeProps) {
  return (
    <div className="flex flex-col gap-4 mask-x-from-85% motion-reduce:mask-none">
      {toolRows.map((tools, row) => (
        <Marquee key={tools[0].name} reverse={row % 2 === 1}>
          {tools.map((tool) => (
            <ToolCard key={tool.name} {...tool} category={categories[tool.category]} />
          ))}
        </Marquee>
      ))}
    </div>
  );
}
