"use client";

import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type ServicesTabsItem = {
  id: string;
  title: string;
  description: string;
  services: readonly { name: string; developing?: boolean }[];
};

type ServicesTabsProps = {
  /** Serialisable service data (no icon components: this is a client island). */
  items: readonly ServicesTabsItem[];
  /** Accessible name of the tab list. */
  label: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Service groups as tabs (homepage wireframe): the tab list on the left
 * (the selected tab is the inverse tile with an arrow, the others show a
 * plus), the selected group's panel on the right. Radix Tabs provides the
 * WAI-ARIA tabs pattern: roles, aria-selected / aria-controls, a single Tab
 * stop with arrow keys (vertical: Up / Down), Home / End, and automatic
 * activation. Below lg the list sits above the panel.
 */
function ServicesTabs({ items, label, className }: ServicesTabsProps) {
  if (items.length === 0) return null;

  return (
    <TabsPrimitive.Root
      defaultValue={items[0].id}
      orientation="vertical"
      className={cn("layout-grid gap-y-gutter", className)}
    >
      <TabsPrimitive.List
        aria-label={label}
        className="col-span-4 flex flex-col gap-3 md:col-span-8 lg:col-span-4"
      >
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.id}
            value={item.id}
            className={cn(
              "group/tab flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl bg-surface px-5 py-4 text-left font-heading text-h4 font-bold shadow-tile transition-[background-color,color,translate] duration-(--duration-regular) ease-emphasized",
              "hover:bg-muted motion-safe:hover:translate-x-1 motion-safe:data-[state=active]:translate-x-0 data-[state=active]:bg-inverse data-[state=active]:text-inverse-foreground",
            )}
          >
            {item.title}
            <ArrowRightIcon
              aria-hidden="true"
              className="hidden size-5 shrink-0 group-data-[state=active]/tab:block motion-safe:group-data-[state=active]/tab:animate-in motion-safe:group-data-[state=active]/tab:slide-in-from-left-2 motion-safe:group-data-[state=active]/tab:fade-in"
            />
            <PlusIcon
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform duration-(--duration-regular) ease-emphasized group-hover/tab:rotate-90 group-data-[state=active]/tab:hidden"
            />
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>

      {items.map((item, index) => (
        <TabsPrimitive.Content
          key={item.id}
          value={item.id}
          data-slide="up"
          className="col-span-4 grid gap-8 rounded-tile bg-surface p-6 shadow-tile md:col-span-8 md:p-8 lg:col-span-8 lg:grid-cols-[1fr_minmax(12rem,15rem)] lg:items-end lg:p-10"
        >
          <div className="flex flex-col gap-4">
            <span
              aria-hidden="true"
              className="font-display text-[length:clamp(4rem,3rem+4vw,7rem)] leading-[0.8] font-bold tracking-[-0.05em] text-secondary"
            >
              {pad(index + 1)}
            </span>
            <h3 className="text-h2 tracking-[-0.03em]">{item.title}</h3>
            <p className="max-w-prose-width text-muted-foreground">
              {item.description}
            </p>
          </div>
          <ul
            role="list"
            aria-label={`${item.title} services`}
            className="flex flex-col gap-2"
          >
            {item.services.map((service, serviceIndex) => (
              <li
                key={service.name}
                data-slide="next"
                style={{ animationDelay: `${120 + serviceIndex * 70}ms` }}
                className="rounded-full bg-background px-4 py-2.5 text-caption font-semibold"
              >
                {service.name}
                {service.developing && (
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    (developing)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}

export { ServicesTabs, type ServicesTabsItem, type ServicesTabsProps };
