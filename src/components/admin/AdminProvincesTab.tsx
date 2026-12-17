import { useMemo, useState } from "react";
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
import {
  AdminListCard,
  AdminListFilterRow,
  AdminListPaginationFooter,
} from "@/components/admin/AdminListCard";
import CourseMultiSelect from "@/components/admin/CourseMultiSelect";
import {
  deleteAdminProvince,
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
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProvinceRow | null>(null);
  const [deletingProvince, setDeletingProvince] = useState<AdminProvinceRow | null>(null);

  const [name, setName] = useState("");
  const [region, setRegion] = useState<VietnamRegion>("north");
  const [isActive, setIsActive] = useState(true);
  const [regularCourseIds, setRegularCourseIds] = useState<string[]>([]);

  const provincesQuery = useQuery({
    queryKey: ["admin", "provinces"],
    queryFn: fetchAdminProvinces,
  });

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(search);
    return (provincesQuery.data ?? []).filter((p) => {
      if (regionFilter !== "all" && p.region !== regionFilter) return false;
      if (!q) return true;
      return normalizeVietnamese(`${p.name} ${p.code}`).includes(q);
    });
  }, [provincesQuery.data, search, regionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filtered, safePage, pageSize],
  );

  const saveMutation = useMutation({
    mutationFn: () =>
      upsertAdminProvince({
        code: editing?.code,
        name,
        region,
        is_active: isActive,
        sort_order: editing?.sort_order ?? 100,
        regular_course_ids: regularCourseIds,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "provinces"] });
      queryClient.invalidateQueries({ queryKey: ["province-picker"] });
      toast.success(editing ? "Đã cập nhật tỉnh, thành phố." : "Đã thêm tỉnh, thành phố.");
      setDialogOpen(false);
    },
    onError: () => toast.error("Không lưu được tỉnh, thành phố."),
  });

  const deleteMutation = useMutation({
    mutationFn: (targetCode: string) => deleteAdminProvince(targetCode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "provinces"] });
      queryClient.invalidateQueries({ queryKey: ["province-picker"] });
      toast.success("Đã xoá tỉnh, thành phố.");
      setDeletingProvince(null);
    },
    onError: (err: { code?: string }) => {
      if (err?.code === "23503") {
        toast.error(
          "Không thể xoá tỉnh, thành phố đang có trường chuyên trực thuộc. Hãy chuyển hoặc xoá trường trước.",
        );
      } else {
        toast.error("Không xoá được tỉnh, thành phố.");
      }
      setDeletingProvince(null);
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ targetCode, active }: { targetCode: string; active: boolean }) =>
      toggleProvinceActive(targetCode, active),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "provinces"] });
      queryClient.invalidateQueries({ queryKey: ["province-picker"] });
      toast.success("Đã cập nhật trạng thái tỉnh, thành phố.");
    },
    onError: () => toast.error("Không đổi được trạng thái."),
  });

  function openCreate() {
    setEditing(null);
    setName("");
    setRegion("north");
    setIsActive(true);
    setRegularCourseIds([]);
    setDialogOpen(true);
  }

  function openEdit(prov: AdminProvinceRow) {
    setEditing(prov);
    setName(prov.name);
    setRegion(prov.region);
    setIsActive(prov.is_active);
    setRegularCourseIds(prov.regular_course_ids);
    setDialogOpen(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 flex-1 text-sm text-bm-ink-muted">
          Quản lý 34 tỉnh, thành phố và khoá Toán thường gắn kèm.
        </p>
        <Button onClick={openCreate} className="min-h-11 shrink-0">
          <Plus className="mr-1.5 h-4 w-4" />
          Thêm tỉnh, thành phố
        </Button>
      </div>

      <AdminListCard
        filters={(
          <AdminListFilterRow>
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-bm-ink-muted" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Tìm tên tỉnh, thành phố..."
                className="pl-9"
              />
            </div>
            <Select
              value={regionFilter}
              onValueChange={(v) => {
                setRegionFilter(v as RegionFilter);
                setCurrentPage(1);
              }}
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
        totalLabel={`${filtered.length} tỉnh, thành phố`}
        footer={(
          <AdminListPaginationFooter
            pageSize={pageSize}
            onPageSizeChange={(v) => {
              setPageSize(Number(v));
              setCurrentPage(1);
            }}
            currentPage={safePage}
            totalPages={totalPages}
            onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
            onNext={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            onGoPage={setCurrentPage}
          />
        )}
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
                <TableHead className="whitespace-nowrap">Tỉnh, thành phố</TableHead>
                <TableHead className="whitespace-nowrap">Miền</TableHead>
                <TableHead className="whitespace-nowrap">Khoá học</TableHead>
                <TableHead className="text-center whitespace-nowrap">Trạng thái</TableHead>
                <TableHead className="text-right whitespace-nowrap">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((prov) => (
                <TableRow key={prov.code}>
                  <TableCell className="whitespace-nowrap">
                    <div className="font-semibold text-bm-ink">{prov.name}</div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{REGION_LABEL[prov.region]}</TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-bm-ink-muted">
                    Toán thường: {prov.regular_course_ids.length}
                  </TableCell>
                  <TableCell className="text-center whitespace-nowrap">
                    <Badge
                      variant={prov.is_active ? "default" : "secondary"}
                      className="whitespace-nowrap"
                    >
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
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Xoá ${prov.name}`}
                        onClick={() => setDeletingProvince(prov)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editing ? `Chỉnh sửa ${editing.name}` : "Thêm tỉnh, thành phố"}
            </DialogTitle>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) {
                toast.error("Tên tỉnh, thành phố không được để trống.");
                return;
              }
              saveMutation.mutate();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="admin-province-name">Tên tỉnh, thành phố *</Label>
              <Input
                id="admin-province-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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

            <CourseMultiSelect
              id="admin-province-regular-courses"
              label="Khoá Toán thường"
              selectedIds={regularCourseIds}
              onChange={setRegularCourseIds}
              placeholder="Tìm tên khoá Toán thường..."
            />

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

      <AlertDialog
        open={Boolean(deletingProvince)}
        onOpenChange={(open) => !open && setDeletingProvince(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xoá tỉnh, thành phố?</AlertDialogTitle>
            <AlertDialogDescription>
              Tỉnh, thành phố <strong>{deletingProvince?.name}</strong> sẽ bị xoá vĩnh viễn. Nếu đang có trường chuyên trực thuộc, bạn cần chuyển hoặc xoá trường trước.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Huỷ</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingProvince && deleteMutation.mutate(deletingProvince.code)}
            >
              Xoá
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
