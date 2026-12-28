"use client";

import * as React from "react";
import { Moon, Sun, Monitor, Leaf } from "lucide-react";
import { useTheme } from "@/components/language-box/theme-provider";
import { useLanguage } from "@/lib/i18n/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className="lb-icon-btn"
        aria-label={t("theme_toggle")}
        title={t("theme_toggle")}
      >
        <Sun className="h-4 w-4 lb-icon-sun" aria-hidden="true" />
      </button>
    );
  }

  const renderIcon = () => {
    if (theme === "light")
      return <Sun className="h-4 w-4 lb-icon-sun" aria-hidden="true" />;
    if (theme === "emerald")
      return <Leaf className="h-4 w-4 lb-icon-leaf" aria-hidden="true" />;
    if (theme === "system")
      return <Monitor className="h-4 w-4 lb-icon-system" aria-hidden="true" />;
    return <Moon className="h-4 w-4 lb-icon-moon" aria-hidden="true" />;
  };

  const itemClass = (isActive: boolean) =>
    `lb-menu-item cursor-pointer${isActive ? " lb-menu-item-active" : ""}`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="lb-icon-btn"
          title={t("theme_toggle")}
          aria-label={t("theme_toggle")}
        >
          {renderIcon()}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="lb-menu-content min-w-[180px] z-50"
      >
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className={itemClass(theme === "dark")}
          data-active={theme === "dark" ? "true" : undefined}
        >
          <Moon className="h-4 w-4 lb-icon-moon" aria-hidden="true" />
          <span>{t("theme_dark")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className={itemClass(theme === "light")}
          data-active={theme === "light" ? "true" : undefined}
        >
          <Sun className="h-4 w-4 lb-icon-sun" aria-hidden="true" />
          <span>{t("theme_light")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("emerald")}
          className={itemClass(theme === "emerald")}
          data-active={theme === "emerald" ? "true" : undefined}
        >
          <Leaf className="h-4 w-4 lb-icon-leaf" aria-hidden="true" />
          <span>{t("theme_emerald")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className={itemClass(theme === "system")}
          data-active={theme === "system" ? "true" : undefined}
        >
          <Monitor className="h-4 w-4 lb-icon-system" aria-hidden="true" />
          <span>{t("theme_system")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
