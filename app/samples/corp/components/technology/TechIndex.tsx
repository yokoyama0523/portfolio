import { technologyPage } from "../../content/technology";
import { cn } from "../../lib/utils";

export function TechIndex({ active }: { active: string }) {
  return (
    <nav aria-label={technologyPage.indexLabel} className="max-lg:hidden lg:col-span-3">
      <ul className="sticky top-sticky grid border-t border-rule">
        {technologyPage.capabilities.map((item) => (
          <li key={item.id} className="border-b border-rule">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className="flex items-center gap-3 py-4 text-14 tracking-8 text-mute transition-colors duration-300 hover:text-ink current:text-ink"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 bg-blue transition-opacity duration-300",
                  active === item.id ? "opacity-100" : "opacity-0",
                )}
              />
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
