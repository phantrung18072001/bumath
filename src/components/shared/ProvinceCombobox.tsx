import { useMemo, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  VIETNAM_PROVINCES,
  getProvinceByCode,
  matchesAccentInsensitive,
} from "@/lib/constants/provinces";
import { cn } from "@/lib/utils";

export interface ProvinceComboboxProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  includeAllOption?: boolean;
  placeholder?: string;
  className?: string;
}

export function ProvinceCombobox({
  id,
  value,
  onChange,
  includeAllOption = false,
  placeholder = "Chọn tỉnh, thành",
  className,
}: ProvinceComboboxProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const options = useMemo(() => {
    const base = includeAllOption
      ? [{ code: "all", name: "Cả nước" }, ...VIETNAM_PROVINCES]
      : [...VIETNAM_PROVINCES];
    return base.filter((opt) => matchesAccentInsensitive(opt.name, search));
  }, [includeAllOption, search]);

  const selectedLabel =
    value === "all" && includeAllOption
      ? "Cả nước"
      : (getProvinceByCode(value)?.name ?? placeholder);

  return (
    <Popover
      modal
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setSearch("");
      }}
    >
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-input bg-bm-white px-3 py-2 text-sm text-bm-ink hover:bg-bm-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
            className,
          )}
        >
          <span className="truncate text-left">{selectedLabel}</span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-bm-ink-muted" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] min-w-[240px] p-0 border-2 border-bm-ink rounded-ctl shadow-hard-m bg-bm-white"
      >
        <Command shouldFilter={false}>
          <CommandInput
            value={search}
            onValueChange={setSearch}
            placeholder="Tìm tỉnh, thành (không dấu)..."
          />
          <CommandList className="max-h-[260px]">
            <CommandEmpty>Không tìm thấy tỉnh, thành.</CommandEmpty>
            <CommandGroup>
              {options.map((opt) => {
                const isSelected = value === opt.code;
                return (
                  <CommandItem
                    key={opt.code}
                    value={opt.code}
                    onSelect={() => {
                      onChange(opt.code);
                      setOpen(false);
                      setSearch("");
                    }}
                    className="min-h-[40px] cursor-pointer text-sm text-bm-ink aria-selected:bg-bm-orange-light data-[selected=true]:bg-bm-orange-light"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4 shrink-0 text-bm-orange-dark",
                        isSelected ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden="true"
                    />
                    <span className="truncate">{opt.name}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
