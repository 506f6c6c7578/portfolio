import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProjectCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  stack: string[];
  detailsUrl: string;
  isExternal: boolean;
  detailsLabel: string;
  sourceUrl?: string;
  sourceLabel: string;
}

export function ProjectCard({
  name,
  description,
  icon: Icon,
  stack,
  detailsUrl,
  isExternal,
  detailsLabel,
  sourceUrl,
  sourceLabel,
}: ProjectCardProps) {
  const DetailsIcon = isExternal ? ArrowUpRight : ArrowRight;

  return (
    <Card className="h-full transition-colors hover:border-primary">
      <CardHeader>
        <Icon className="mb-4 size-6 text-primary-bright" aria-hidden="true" />
        <CardTitle className="text-xl">
          <h3>{name}</h3>
        </CardTitle>
        <CardDescription className="max-w-2xl text-base leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-wrap gap-2 font-mono">
          {stack.map((technology) => (
            <li key={technology}>
              <Badge variant="outline">{technology}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto flex-wrap gap-3">
        <a
          href={detailsUrl}
          {...(isExternal && { target: "_blank", rel: "noopener" })}
          aria-label={`${detailsLabel} ${name}`}
          className={buttonVariants()}
        >
          {detailsLabel}
          <DetailsIcon aria-hidden="true" />
        </a>
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${sourceLabel} ${name}`}
            className={buttonVariants({ variant: "outline" })}
          >
            {sourceLabel}
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
