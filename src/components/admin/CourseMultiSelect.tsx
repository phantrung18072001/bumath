import { useMemo, useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { Check, ChevronsUpDown, Loader2, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  fetchCoursesByIds,
  searchCoursesForLinking,
  type CoursePickerOption,
} from "@/lib/api/courses";
import { cn } from "@/lib/utils";

interface CourseMultiSelectProps {
  id: string;
  label: string;
  selectedIds: string[];
  onChange: (nextIds: string[]) => void;
  placeholder?: string;
}

const PAGE_SIZE = 20;

export default function CourseMultiSelect({
  id,
  label,
  selectedIds,
  onChange,
  placeholder = "Chọn khoá học...",
}: CourseMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 250);

  const selectedKey = selectedIds.join(",");
  const selectedQuery = useQuery({
    queryKey: ["admin", "courses-by-ids", selectedKey],
    queryFn: () => fetchCoursesByIds(selectedIds),
    enabled: selectedIds.length > 0,
    staleTime: 60_000,
  });

  const searchQuery = useInfiniteQuery({
    queryKey: ["admin", "course-linking-search", debouncedSearch],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      searchCoursesForLinking(debouncedSearch, pageParam, PAGE_SIZE),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.hasMore ? allPages.length + 1 : undefined,
    enabled: open,
    staleTime: 30_000,
  });

  const results = useMemo(
    () => searchQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [searchQuery.data],
  );

  const selectedOptionsMap = useMemo(() => {
    const map = new Map<string, CoursePickerOption>();
    for (const c of selectedQuery.data ?? []) map.set(c.id, c);
    for (const c of results) map.set(c.id, c);
    return map;
  }, [selectedQuery.data, results]);

  function toggleCourse(courseId: string) {
    if (selectedIds.includes(courseId)) {
      onChange(selectedIds.filter((x) => x !== courseId));
    } else {
      onChange([...selectedIds, courseId]);
    }
  }

  function handleListScroll(e: React.UIEvent<HTMLDivElement>) {
    if (!searchQuery.hasNextPage || searchQuery.isFetchingNextPage) return;
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 48) {
      void searchQuery.fetchNextPage();
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="font-semibold text-bm-ink">
          {label} ({selectedIds.length})
        </Label>
        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-xs font-medium text-bm-ink-muted hover:text-bm-red cursor-pointer"
          >
            Bỏ chọn tất cả
          </button>
        )}
      </div>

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
            className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-input bg-bm-white px-3 py-2 text-sm text-bm-ink hover:bg-bm-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="truncate text-left text-bm-ink-muted">
              {selectedIds.length > 0
                ? `Đã chọn ${selectedIds.length} khoá — bấm để thêm hoặc sửa`
                : placeholder}
            </span>
            <ChevronsUpDown
              className="h-4 w-4 shrink-0 text-bm-ink-muted"
              aria-hidden="true"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[var(--radix-popover-trigger-width)] min-w-[260px] p-0 border-2 border-bm-ink rounded-ctl shadow-hard-m bg-bm-white"
        >
          <Command shouldFilter={false}>
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Gõ tên khoá học để tìm..."
            />
            <CommandList
              className="max-h-[240px]"
              onScroll={handleListScroll}
            >
              {searchQuery.isLoading ? (
                <div className="flex items-center justify-center gap-2 py-6 text-xs text-bm-ink-muted">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Đang tải khoá học...
                </div>
              ) : (
                <>
                  <CommandEmpty>Không tìm thấy khoá học phù hợp.</CommandEmpty>
                  <CommandGroup>
                    {results.map((course) => {
                      const isSelected = selectedIds.includes(course.id);
                      return (
                        <CommandItem
                          key={course.id}
                          value={course.id}
                          onSelect={() => toggleCourse(course.id)}
                          className="min-h-[40px] cursor-pointer text-sm text-bm-ink aria-selected:bg-bm-orange-soft data-[selected=true]:bg-bm-orange-soft"
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4 shrink-0 text-bm-orange-dark",
                              isSelected ? "opacity-100" : "opacity-0",
                            )}
                            aria-hidden="true"
                          />
                          <span className="truncate">{course.title}</span>
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                  {searchQuery.isFetchingNextPage && (
                    <div className="flex items-center justify-center gap-1.5 py-2 text-xs text-bm-ink-muted">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      Đang tải thêm...
                    </div>
                  )}
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedIds.map((courseId) => {
            const option = selectedOptionsMap.get(courseId);
            return (
              <span
                key={courseId}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-bm-ink/40 bg-bm-orange-soft px-3 py-1.5 text-sm font-semibold text-bm-ink"
              >
                <span className="truncate max-w-[260px]">
                  {option?.title ?? "Đang tải..."}
                </span>
                <button
                  type="button"
                  aria-label={`Gỡ ${option?.title ?? "khoá học"}`}
                  onClick={() => toggleCourse(courseId)}
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md hover:bg-bm-white/70 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
