"use client";

import * as React from "react";
import { ChevronDownIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Kbd } from "@/components/ui/kbd";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

function useIsMac() {
  return React.useSyncExternalStore(
    () => () => {},
    () =>
      /Mac|iPhone|iPad/.test(navigator.platform) ||
      navigator.userAgent.includes("Mac"),
    () => false,
  );
}

function ShortcutKey({ children }: { children: string }) {
  return (
    <Kbd className="h-5 min-w-5 border border-ca-option-border bg-transparent px-1 font-inter text-[11px] font-medium text-ca-ink/70 shadow-none md:text-xs">
      {children}
    </Kbd>
  );
}

export function SearchableDropdownQuestion({
  options,
  value,
  onChange,
  mode = "single",
  placeholder = "Select from list",
  exclusiveOption,
  error,
}: {
  options: readonly string[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  mode?: "single" | "multiple";
  placeholder?: string;
  exclusiveOption?: string;
  error?: string;
}) {
  const isMac = useIsMac();
  const [open, setOpen] = React.useState(false);
  const openedWithKeyboard = React.useRef(false);
  const selected = Array.isArray(value) ? value : value ? [value] : [];

  const selectHighlighted = () => {
    const item = document.querySelector(
      '[data-slot="command"] [cmdk-item=""][data-selected="true"]:not([data-disabled="true"])',
    );
    if (item instanceof HTMLElement) item.click();
  };

  const toggleValue = (option: string) => {
    if (mode === "single") {
      onChange(option);
      setOpen(false);
      return;
    }

    const current = Array.isArray(value) ? value : [];

    if (exclusiveOption && option === exclusiveOption) {
      onChange(current.includes(exclusiveOption) ? [] : [exclusiveOption]);
      return;
    }

    const withoutExclusive = exclusiveOption
      ? current.filter((item) => item !== exclusiveOption)
      : current;

    if (withoutExclusive.includes(option)) {
      onChange(withoutExclusive.filter((item) => item !== option));
    } else {
      onChange([...withoutExclusive, option]);
    }
  };

  return (
    <div className="flex w-full max-w-[440px] flex-col items-start gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="caTrigger"
            size="caTrigger"
            data-survey-dropdown=""
            aria-expanded={open}
            onKeyDown={(event) => {
              // Tab highlights this button. Enter opens the list, and Enter
              // again chooses the highlighted name.
              if (event.key !== "Enter" || event.repeat) return;
              event.preventDefault();
              event.stopPropagation();
              if (!open) {
                openedWithKeyboard.current = true;
                setOpen(true);
                return;
              }
              selectHighlighted();
            }}
            className={cn(
              "w-full justify-between gap-3 text-left font-normal",
              !selected.length && "text-ca-ink/50",
            )}
          >
            {selected.length === 0 ? (
              <span className="min-w-0 flex-1 truncate">{placeholder}</span>
            ) : selected.length === 1 ? (
              <span className="min-w-0 flex-1 truncate text-ca-ink">
                {selected[0]}
              </span>
            ) : (
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-[#1f1f1f]/10 px-2.5 py-1 text-xs md:text-sm font-normal text-ca-ink/60">
                {selected.length} selected
                <span
                  role="button"
                  tabIndex={0}
                  aria-label="Clear selection"
                  className="rounded-sm p-0.5 hover:bg-[#1f1f1f]/10 hover:text-ca-ink"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onChange([]);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    event.stopPropagation();
                    onChange([]);
                  }}
                >
                  <XIcon className="size-3 md:size-3.5" />
                </span>
              </span>
            )}
            <ChevronDownIcon className="size-5 shrink-0 opacity-70" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          side="bottom"
          avoidCollisions={false}
          // Keep a small gap at the viewport edge. The list then scrolls inside
          // this height, so the last option is not hidden under the phone's browser bar.
          collisionPadding={{ top: 8, bottom: 12 }}
          onOpenAutoFocus={(event) => {
            const fromKeyboard = openedWithKeyboard.current;
            openedWithKeyboard.current = false;
            // A tap on a phone must not focus the search field, or the keyboard
            // covers the list and steals the first option tap.
            if (!fromKeyboard) {
              if (window.matchMedia("(max-width: 767px)").matches) {
                event.preventDefault();
              }
              return;
            }
            // Safari does not move focus into the popover on its own, so arrows
            // and Enter would stay on the button and never reach the list.
            event.preventDefault();
            const content =
              event.target instanceof HTMLElement ? event.target : null;
            const input = content?.querySelector("input");
            if (!(input instanceof HTMLInputElement)) return;
            input.focus();
            window.requestAnimationFrame(() => {
              if (document.activeElement !== input) input.focus();
            });
          }}
          className="flex max-h-(--radix-popover-content-available-height) flex-col overflow-hidden border-ca-option-border bg-[#efefef] p-0 text-ca-ink shadow-none"
          align="start"
        >
          <Command
            className="h-auto max-h-full min-h-0 bg-[#efefef] text-ca-ink"
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.repeat) return;
              if (event.nativeEvent.isComposing) return;
              const item = event.currentTarget.querySelector(
                '[cmdk-item=""][data-selected="true"]:not([data-disabled="true"])',
              );
              if (!(item instanceof HTMLElement)) return;
              // cmdk confirms with a custom event that Safari drops during
              // keydown, including Shift+Enter. A click runs the same select.
              event.preventDefault();
              item.click();
            }}
          >
            <CommandInput
              placeholder="Search..."
              className="font-inter text-base md:text-lg text-ca-ink placeholder:text-ca-ink/40"
            />
            <CommandList className="no-scroll max-h-[min(16rem,calc(var(--radix-popover-content-available-height,16rem)-3rem))]">
              <CommandEmpty className="font-inter text-sm text-ca-ink/50">
                No results found.
              </CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const isSelected = selected.includes(option);
                  return (
                    <CommandItem
                      key={option}
                      value={option}
                      onSelect={() => toggleValue(option)}
                      className="font-inter text-base md:text-lg text-ca-ink data-[selected=true]:bg-[#1f1f1f]/8"
                    >
                      {/*
                        Single-select used an unfilled box, so the grey panel
                        (#efefef) showed through. Multi-select already uses the
                        white Checkbox. Both modes share that box now.
                        <span className="flex size-5 ... rounded-sm border border-ca-option-border" />
                      */}
                      <Checkbox
                        checked={isSelected}
                        tabIndex={-1}
                        className="pointer-events-none"
                      />
                      <span className="min-w-0 flex-1 whitespace-normal text-left">
                        {option}
                      </span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <p className="hidden flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-light text-ca-ink/50 md:flex md:text-sm">
        <span>press</span>
        <ShortcutKey>{isMac ? "⇥" : "Tab"}</ShortcutKey>
        <span>+</span>
        <ShortcutKey>Enter</ShortcutKey>
        <span>to open the list</span>
      </p>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
