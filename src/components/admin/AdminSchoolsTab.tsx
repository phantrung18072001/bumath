import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminListCard, AdminListFilterRow } from "@/components/admin/AdminListCard";
import { fetchCourses, type Course } from "@/lib/api/courses";
import {
  deleteAdminSchool,
  fetchAdminProvinces,
  fetchAdminSchools,
  formatBenchmarkScore,
  parseAliasesInput,
  saveAdminSchool,
  toggleSchoolActive,
  updateSchoolSuggestionStatus,
  type AdminSchoolRow,
  type RegionFilter,
} from "@/lib/api/schools";
import { normalizeVietnamese } from "@/lib/constants/provinces";

export interface SchoolPrefillFromSuggestion {
  suggestionId: string;
  schoolName: string;
  provinceCode?: string | null;
}

interface AdminSchoolsTabProps {
  prefillSuggestion?: SchoolPrefillFromSuggestion | null;
  onPrefillConsumed?: () => void;
}

export default function AdminSchoolsTab({
  prefillSuggestion,
  onPrefillConsumed,
}: AdminSchoolsTabProps) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<AdminSchoolRow | null>(null);
  const [deletingSchool, setDeletingSchool] = useState<AdminSchoolRow | null>(null);
  const [linkedSuggestionId, setLinkedSuggestionId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [aliasesRaw, setAliasesRaw] = useState("");
  const [provinceCode, setProvinceCode] = useState("ha-noi");
  const [benchmarkRaw, setBenchmarkRaw] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [specializedCourseIds, setSpecializedCourseIds] = useState<string[]>([]);
  const [conditionalCourseIds, setConditionalCourseIds] = useState<string[]>([]);

  const schoolsQuery = useQuery({
    queryKey: ["admin", "schools"],
    queryFn: fetchAdminSchools,
  });

  const provincesQuery = useQuery({
    queryKey: ["admin", "provinces"],
    queryFn: fetchAdminProvinces,
  });

  const coursesQuery = useQuery({
    queryKey: ["admin", "all-courses-for-linking"],
    queryFn: fetchCourses,
  });

  useEffect(() => {
    if (!prefillSuggestion) return;
    setEditingSchool(null);
    setLinkedSuggestionId(prefillSuggestion.suggestionId);
    setName(prefillSuggestion.schoolName);
    setAliasesRaw("");
    setProvinceCode(prefillSuggestion.provinceCode || "ha-noi");
    setBenchmarkRaw("");
    setIsActive(true);
    setSpecializedCourseIds([]);
    setConditionalCourseIds([]);
    setDialogOpen(true);
    onPrefillConsumed?.();
  }, [prefillSuggestion, onPrefillConsumed]);

  const filteredSchools = useMemo(() => {
    const q = normalizeVietnamese(search);
    return (schoolsQuery.data ?? []).filter((s) => {
      if (regionFilter !== "all" && s.region !== regionFilter) return false;
      if (!q) return true;
      const hay = [s.name, s.province_name, ...(s.short_aliases ?? [])].join(" ");
      return normalizeVietnamese(hay).includes(q);
    });
  }, [schoolsQuery.data, search, regionFilter]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const trimmedBenchmark = benchmarkRaw.trim().replace(",", ".");
      let parsedBenchmark: number | null = null;
      if (trimmedBenchmark !== "") {
        const num = Number(trimmedBenchmark);
        if (Number.isNaN(num) || num < 0 || num > 10) {
          throw new Error("Điểm mốc m phải nằm trong khoảng 0 đến 10.");
        }
        parsedBenchmark = num;
      }

      const saved = await saveAdminSchool({
        id: editingSchool?.id,
        name,
        short_aliases: parseAliasesInput(aliasesRaw),
        province_code: provinceCode,
        benchmark_score: parsedBenchmark,
        is_active: isActive,
        sort_order: editingSchool?.sort_order ?? 100,
        specialized_course_ids: specializedCourseIds,
        conditional_course_ids: conditionalCourseIds,
      });

      if (linkedSuggestionId) {
        await updateSchoolSuggestionStatus(linkedSuggestionId, "approved");
      }
      return saved;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "schools"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "school-suggestions"] });
      queryClient.invalidateQueries({ queryKey: ["school-picker"] });
      queryClient.invalidateQueries({ queryKey: ["active-school-count"] });
      toast.success(editingSchool ? "Đã cập nhật trường." : "Đã thêm trường mới.");
      setDialogOpen(false);
      setLinkedSuggestionId(null);
    },
    onError: (err: Error) => {
      toast.error(err.message || "Không lưu được trường. Vui lòng thử lại.");
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      toggleSchoolActive(id, active),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "schools"] });
      queryClient.invalidateQueries({ queryKey: ["school-picker"] });
      queryClient.invalidateQueries({ queryKey: ["active-school-count"] });
      toast.success("Đã cập nhật trạng thái hiển thị.");
    },
    onError: () => toast.error("Không đổi được trạng thái trường."),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteAdminSchool(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "schools"] });
      queryClient.invalidateQueries({ queryKey: ["school-picker"] });
      queryClient.invalidateQueries({ queryKey: ["active-school-count"] });
      toast.success("Đã xoá trường.");
      setDeletingSchool(null);
    },
    onError: () => toast.error("Không xoá được trường."),
  });

  function openCreate() {
    setEditingSchool(null);
    setLinkedSuggestionId(null);
    setName("");
    setAliasesRaw("");
    setProvinceCode(provincesQuery.data?.[0]?.code ?? "ha-noi");
    setBenchmarkRaw("");
    setIsActive(true);
    setSpecializedCourseIds([]);
    setConditionalCourseIds([]);
    setDialogOpen(true);
  }

  function openEdit(school: AdminSchoolRow) {
    setEditingSchool(school);
    setLinkedSuggestionId(null);
    setName(school.name);
    setAliasesRaw((school.short_aliases ?? []).join(", "));
    setProvinceCode(school.province_code);
    setBenchmarkRaw(school.benchmark_score != null ? String(school.benchmark_score) : "");
    setIsActive(school.is_active);
    setSpecializedCourseIds(school.specialized_course_ids);
    setConditionalCourseIds(school.conditional_course_ids);
    setDialogOpen(true);
  }

  function toggleCourseSelection(
    courseId: string,
    current: string[],
    setter: (next: string[]) => void,
  ) {
    setter(
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId],
    );
  }

  const allCourses: Course[] = coursesQuery.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bm-ink-muted">
          Quản lý danh sách trường chuyên, từ khoá viết tắt, điểm mốc <strong>m</strong> (mặc định 7,0) và gắn khoá học cho Ô 1 / Ô 2.
        </p>
        <Button onClick={openCreate} className="min-h-11">
          <Plus className="mr-1.5 h-4 w-4" />
          Thêm trường
        </Button>
      </div>

      <AdminListCard
        filters={(
          <AdminListFilterRow>
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-bm-ink-muted" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm tên trường, viết tắt (ams, khtn) hoặc tỉnh..."
                className="pl-9"
              />
            </div>
            <Select
              value={regionFilter}
              onValueChange={(v) => setRegionFilter(v as RegionFilter)}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Tất cả miền" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cả nước</SelectItem>
                <SelectItem value="north">Miền Bắc</SelectItem>
                <SelectItem value="central">Miền Trung</SelectItem>
                <SelectItem value="south">Miền Nam</SelectItem>
              </SelectContent>
            </Select>
          </AdminListFilterRow>
        )}
        totalLabel={`${filteredSchools.length} trường`}
        footer={null}
      >

        {schoolsQuery.isLoading ? (
          <div className="space-y-2 p-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : filteredSchools.length === 0 ? (
          <div className="p-8 text-center text-sm text-bm-ink-muted">
            Không có trường nào khớp bộ lọc.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trường</TableHead>
                <TableHead>Tỉnh, thành</TableHead>
                <TableHead>Mốc m</TableHead>
                <TableHead>Khoá gắn</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSchools.map((school) => (
                <TableRow key={school.id}>
                  <TableCell>
                    <div className="font-semibold text-bm-ink">{school.name}</div>
                    {school.short_aliases.length > 0 && (
                      <div className="text-xs text-bm-ink-muted">
                        Viết tắt: {school.short_aliases.join(", ")}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{school.province_name}</TableCell>
                  <TableCell>
                    <span className="font-semibold">
                      {formatBenchmarkScore(school.benchmark_score)}
                    </span>
                    {school.benchmark_score == null && (
                      <span className="ml-1 text-xs text-bm-ink-muted">(mặc định)</span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-bm-ink-muted">
                    Ô 1: {school.specialized_course_ids.length} · Ô 2:{" "}
                    {school.conditional_course_ids.length}
                  </TableCell>
                  <TableCell>
                    <Badge variant={school.is_active ? "default" : "secondary"}>
                      {school.is_active ? "Đang hiện" : "Đã ẩn"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={school.is_active ? "Ẩn trường" : "Hiện trường"}
                        onClick={() =>
                          toggleMutation.mutate({ id: school.id, active: !school.is_active })
                        }
                      >
                        {school.is_active ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Sửa ${school.name}`}
                        onClick={() => openEdit(school)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Xoá ${school.name}`}
                        onClick={() => setDeletingSchool(school)}
                      >
                        <Trash2 className="h-4 w-4 text-bm-red" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </AdminListCard>

      {/* Create / Edit School Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingSchool ? "Chỉnh sửa trường chuyên" : "Thêm trường chuyên"}
            </DialogTitle>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) {
                toast.error("Tên trường không được để trống.");
                return;
              }
              saveMutation.mutate();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="admin-school-name">Tên trường *</Label>
              <Input
                id="admin-school-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: THPT chuyên Hà Nội – Amsterdam"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="admin-school-province">Tỉnh, thành *</Label>
                <Select value={provinceCode} onValueChange={setProvinceCode}>
                  <SelectTrigger id="admin-school-province">
                    <SelectValue placeholder="Chọn tỉnh..." />
                  </SelectTrigger>
                  <SelectContent>
                    {(provincesQuery.data ?? []).map((p) => (
                      <SelectItem key={p.code} value={p.code}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admin-school-benchmark">
                  Điểm mốc m (để trống = 7,0)
                </Label>
                <Input
                  id="admin-school-benchmark"
                  type="number"
                  step="0.25"
                  min="0"
                  max="10"
                  value={benchmarkRaw}
                  onChange={(e) => setBenchmarkRaw(e.target.value)}
                  placeholder="7.0"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="admin-school-aliases">
                Từ khoá viết tắt (phân cách bằng dấu phẩy)
              </Label>
              <Input
                id="admin-school-aliases"
                value={aliasesRaw}
                onChange={(e) => setAliasesRaw(e.target.value)}
                placeholder="ams, amsterdam, hna"
              />
            </div>

            <div className="space-y-2 rounded-lg border border-bm-line p-3">
              <Label className="font-semibold">
                Gắn khoá Ô 1 — Chuyên Toán ({specializedCourseIds.length})
              </Label>
              <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                {allCourses.map((c) => (
                  <label
                    key={c.id}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={specializedCourseIds.includes(c.id)}
                      onCheckedChange={() =>
                        toggleCourseSelection(
                          c.id,
                          specializedCourseIds,
                          setSpecializedCourseIds,
                        )
                      }
                    />
                    <span className="truncate">{c.title}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-bm-line p-3">
              <Label className="font-semibold">
                Gắn khoá Ô 2 — Toán điều kiện ({conditionalCourseIds.length})
              </Label>
              <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                {allCourses.map((c) => (
                  <label
                    key={c.id}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={conditionalCourseIds.includes(c.id)}
                      onCheckedChange={() =>
                        toggleCourseSelection(
                          c.id,
                          conditionalCourseIds,
                          setConditionalCourseIds,
                        )
                      }
                    />
                    <span className="truncate">{c.title}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <Checkbox
                checked={isActive}
                onCheckedChange={(v) => setIsActive(Boolean(v))}
              />
              Hiển thị trường này cho học sinh
            </label>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Huỷ
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending && (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                )}
                Lưu trường
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog
        open={Boolean(deletingSchool)}
        onOpenChange={(open) => !open && setDeletingSchool(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xoá trường khỏi danh sách?</AlertDialogTitle>
            <AlertDialogDescription>
              Trường <strong>{deletingSchool?.name}</strong> sẽ bị xoá vĩnh viễn. Nếu chỉ muốn tạm ẩn, hãy dùng nút Ẩn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Huỷ</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingSchool && deleteMutation.mutate(deletingSchool.id)}
            >
              Xoá trường
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
