import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Loader2, Pencil, Plus, Search } from "lucide-react";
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
  fetchAdminProvinces,
  toggleProvinceActive,
  upsertAdminProvince,
  type AdminProvinceRow,
  type RegionFilter,
} from "@/lib/api/schools";
import { normalizeVietnamese, type VietnamRegion } from "@/lib/constants/provinces";

const REGION_LABEL: Record<VietnamRegion, string> = {
  north: "Miền Bắc",
  central: "Miền Trung",
  south: "Miền Nam",
};

export default function AdminProvincesTab() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProvinceRow | null>(null);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [region, setRegion] = useState<VietnamRegion>("north");
  const [isActive, setIsActive] = useState(true);
  const [regularCourseIds, setRegularCourseIds] = useState<string[]>([]);

  const provincesQuery = useQuery({
    queryKey: ["admin", "provinces"],
    queryFn: fetchAdminProvinces,
  });

  const coursesQuery = useQuery({
    queryKey: ["admin", "all-courses-for-linking"],
    queryFn: fetchCourses,
  });

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(search);
    return (provincesQuery.data ?? []).filter((p) => {
      if (regionFilter !== "all" && p.region !== regionFilter) return false;
      if (!q) return true;
      return normalizeVietnamese(`${p.name} ${p.code}`).includes(q);
    });
  }, [provincesQuery.data, search, regionFilter]);

  const saveMutation = useMutation({
    mutationFn: () =>
      upsertAdminProvince({
        code: editing?.code ?? (code.trim() || undefined),
        name,
        region,
        is_active: isActive,
        sort_order: editing?.sort_order ?? 100,
        regular_course_ids: regularCourseIds,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "provinces"] });
      queryClient.invalidateQueries({ queryKey: ["province-picker"] });
      toast.success(editing ? "Đã cập nhật tỉnh, thành." : "Đã thêm tỉnh, thành.");
      setDialogOpen(false);
    },
    onError: () => toast.error("Không lưu được tỉnh, thành."),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ targetCode, active }: { targetCode: string; active: boolean }) =>
      toggleProvinceActive(targetCode, active),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "provinces"] });
      queryClient.invalidateQueries({ queryKey: ["province-picker"] });
      toast.success("Đã cập nhật trạng thái tỉnh, thành.");
    },
    onError: () => toast.error("Không đổi được trạng thái."),
  });

  function openCreate() {
    setEditing(null);
    setName("");
    setCode("");
    setRegion("north");
    setIsActive(true);
    setRegularCourseIds([]);
    setDialogOpen(true);
  }

  function openEdit(prov: AdminProvinceRow) {
    setEditing(prov);
    setName(prov.name);
    setCode(prov.code);
    setRegion(prov.region);
    setIsActive(prov.is_active);
    setRegularCourseIds(prov.regular_course_ids);
    setDialogOpen(true);
  }

  const allCourses: Course[] = coursesQuery.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bm-ink-muted">
          Danh sách 34 tỉnh, thành hiện hành và khoá Toán thường (Ô 2) gắn theo từng tỉnh.
        </p>
        <Button onClick={openCreate} className="min-h-11">
          <Plus className="mr-1.5 h-4 w-4" />
          Thêm tỉnh, thành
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
                placeholder="Tìm tên tỉnh, thành..."
                className="pl-9"
              />
            </div>
            <Select
              value={regionFilter}
              onValueChange={(v) => setRegionFilter(v as RegionFilter)}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Cả nước" />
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
        totalLabel={`${filtered.length} tỉnh, thành`}
        footer={null}
      >

        {provincesQuery.isLoading ? (
          <div className="space-y-2 p-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tỉnh, thành</TableHead>
                <TableHead>Miền</TableHead>
                <TableHead>Khoá Toán thường</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((prov) => (
                <TableRow key={prov.code}>
                  <TableCell>
                    <div className="font-semibold text-bm-ink">{prov.name}</div>
                    <div className="text-xs text-bm-ink-muted">{prov.code}</div>
                  </TableCell>
                  <TableCell>{REGION_LABEL[prov.region]}</TableCell>
                  <TableCell className="text-sm text-bm-ink-muted">
                    {prov.regular_course_ids.length} khoá
                  </TableCell>
                  <TableCell>
                    <Badge variant={prov.is_active ? "default" : "secondary"}>
                      {prov.is_active ? "Đang hiện" : "Đã ẩn"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={prov.is_active ? "Ẩn tỉnh" : "Hiện tỉnh"}
                        onClick={() =>
                          toggleMutation.mutate({
                            targetCode: prov.code,
                            active: !prov.is_active,
                          })
                        }
                      >
                        {prov.is_active ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Sửa ${prov.name}`}
                        onClick={() => openEdit(prov)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </AdminListCard>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editing ? `Chỉnh sửa ${editing.name}` : "Thêm tỉnh, thành"}
            </DialogTitle>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) {
                toast.error("Tên tỉnh, thành không được để trống.");
                return;
              }
              saveMutation.mutate();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="admin-province-name">Tên tỉnh, thành *</Label>
              <Input
                id="admin-province-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {!editing && (
              <div className="space-y-1.5">
                <Label htmlFor="admin-province-code">Mã (để trống tự tạo)</Label>
                <Input
                  id="admin-province-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="vd: ha-noi"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="admin-province-region">Miền *</Label>
              <Select
                value={region}
                onValueChange={(v) => setRegion(v as VietnamRegion)}
              >
                <SelectTrigger id="admin-province-region">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="north">Miền Bắc</SelectItem>
                  <SelectItem value="central">Miền Trung</SelectItem>
                  <SelectItem value="south">Miền Nam</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 rounded-lg border border-bm-line p-3">
              <Label className="font-semibold">
                Gắn khoá Toán thường ({regularCourseIds.length})
              </Label>
              <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
                {allCourses.map((c) => (
                  <label
                    key={c.id}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={regularCourseIds.includes(c.id)}
                      onCheckedChange={() =>
                        setRegularCourseIds((prev) =>
                          prev.includes(c.id)
                            ? prev.filter((id) => id !== c.id)
                            : [...prev, c.id],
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
              Hiển thị tỉnh này cho học sinh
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
                Lưu
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
