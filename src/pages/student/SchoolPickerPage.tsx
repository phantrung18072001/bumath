import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import StudentLayout from "@/components/student/StudentLayout";
import { Abu } from "@/components/shared/Abu";
import { BmSearchInput } from "@/components/shared/BmSearchInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import {
  fetchProvincePickerData,
  fetchSchoolPickerData,
  filterProvinces,
  filterSchools,
  resolveTargetCourseRoute,
  setStudentTarget,
  submitSchoolSuggestion,
  type ProvincePickerItem,
  type RegionFilter,
  type SchoolPickerItem,
  type SchoolTrack,
} from "@/lib/api/schools";
import { cn } from "@/lib/utils";
import type { VietnamRegion } from "@/lib/constants/provinces";

const REGION_OPTIONS: { value: RegionFilter; label: string }[] = [
  { value: "all", label: "Cả nước" },
  { value: "north", label: "Miền Bắc" },
  { value: "central", label: "Miền Trung" },
  { value: "south", label: "Miền Nam" },
];

const REGION_LABELS: Record<VietnamRegion, string> = {
  north: "Miền Bắc",
  central: "Miền Trung",
  south: "Miền Nam",
};

type Track2Mode = "school" | "province";

export default function SchoolPickerPage() {
  const { track: trackParam } = useParams<{ track: string }>();
  const navigate = useNavigate();
  const { user, profile, refreshProfile } = useAuth();

  const isTrack2 = trackParam === "toan-dieu-kien";
  const schoolTrack: SchoolTrack = isTrack2 ? "conditional" : "specialized";

  const [track2Mode, setTrack2Mode] = useState<Track2Mode>("school");
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("all");
  const [selectingKey, setSelectingKey] = useState<string | null>(null);

  const [suggestOpen, setSuggestOpen] = useState(false);
  const [suggestName, setSuggestName] = useState("");
  const [suggestProvince, setSuggestProvince] = useState("");
  const [suggestNote, setSuggestNote] = useState("");

  const activeMode: Track2Mode = isTrack2 ? track2Mode : "school";

  const schoolsQuery = useQuery({
    queryKey: ["school-picker", schoolTrack],
    queryFn: () => fetchSchoolPickerData(schoolTrack),
    enabled: activeMode === "school",
    staleTime: 2 * 60_000,
  });

  const provincesQuery = useQuery({
    queryKey: ["province-picker"],
    queryFn: fetchProvincePickerData,
    enabled: activeMode === "province",
    staleTime: 2 * 60_000,
  });

  const filteredSchools = useMemo(
    () => filterSchools(schoolsQuery.data?.schools ?? [], searchQuery, regionFilter),
    [schoolsQuery.data?.schools, searchQuery, regionFilter],
  );

  const filteredProvinces = useMemo(
    () => filterProvinces(provincesQuery.data?.provinces ?? [], searchQuery, regionFilter),
    [provincesQuery.data?.provinces, searchQuery, regionFilter],
  );

  const nationalFallback =
    activeMode === "school"
      ? schoolsQuery.data?.nationalFallback ?? null
      : provincesQuery.data?.nationalFallback ?? null;

  const isLoading = activeMode === "school" ? schoolsQuery.isLoading : provincesQuery.isLoading;
  const resultCount = activeMode === "school" ? filteredSchools.length : filteredProvinces.length;

  const suggestMutation = useMutation({
    mutationFn: () =>
      submitSchoolSuggestion({
        userId: user!.id,
        schoolName: suggestName,
        provinceName: suggestProvince,
        track: activeMode === "province" ? "regular" : schoolTrack,
        note: suggestNote,
      }),
    onSuccess: () => {
      toast.success("Đã gửi đề xuất trường! Quản trị sẽ xem xét bổ sung sớm.");
      setSuggestOpen(false);
      setSuggestName("");
      setSuggestProvince("");
      setSuggestNote("");
    },
    onError: () => {
      toast.error("Không gửi được đề xuất. Vui lòng thử lại.");
    },
  });

  async function handleSelectSchool(school: SchoolPickerItem) {
    setSelectingKey(school.id);
    try {
      if (user) {
        await setStudentTarget({ schoolId: school.id });
        await refreshProfile?.();
      }
      const route = resolveTargetCourseRoute({
        targetType: "school",
        targetKey: school.slug,
        track: schoolTrack,
        linkedCourses: school.courses,
        nationalFallback,
      });
      if (route.kind === "unavailable" || !route.to) {
        toast.info("Đã đặt trường mục tiêu. Khoá học cho trường này đang được cập nhật.");
        return;
      }
      if (route.usedFallback) {
        toast.info("Trường chưa có khoá riêng — đang mở khoá chung toàn quốc.");
      }
      navigate(route.to);
    } catch {
      toast.error("Không thể cập nhật trường mục tiêu. Vui lòng thử lại.");
    } finally {
      setSelectingKey(null);
    }
  }

  async function handleSelectProvince(province: ProvincePickerItem) {
    setSelectingKey(province.code);
    try {
      if (user) {
        await setStudentTarget({ provinceCode: province.code });
        await refreshProfile?.();
      }
      const route = resolveTargetCourseRoute({
        targetType: "province",
        targetKey: province.code,
        track: "regular",
        linkedCourses: province.courses,
        nationalFallback,
      });
      if (route.kind === "unavailable" || !route.to) {
        toast.info("Đã đặt tỉnh mục tiêu. Khoá học Toán thường cho tỉnh này đang được cập nhật.");
        return;
      }
      if (route.usedFallback) {
        toast.info("Tỉnh chưa có khoá riêng — đang mở khoá chung toàn quốc.");
      }
      navigate(route.to);
    } catch {
      toast.error("Không thể cập nhật tỉnh mục tiêu. Vui lòng thử lại.");
    } finally {
      setSelectingKey(null);
    }
  }

  function handleOpenNationalFallback() {
    if (nationalFallback?.slug) {
      navigate(`/khoa-hoc/${nationalFallback.slug}`);
      return;
    }
    toast.info("Khoá chung toàn quốc đang được cập nhật. Bạn có thể xem tại Khoá học của tôi.");
    navigate("/khoa-hoc");
  }

  function handleOpenSuggestDialog() {
    setSuggestName(searchQuery.trim());
    setSuggestOpen(true);
  }

  return (
    <StudentLayout>
      <div className="space-y-5">
        <Link
          to="/trang-chu"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-bm-orange-dark hover:text-bm-ink"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Trang chủ
        </Link>

        <header className="space-y-1.5">
          <h1 className="font-display text-2xl font-extrabold text-bm-ink sm:text-[32px]">
            {isTrack2
              ? "Ôn thi Toán điều kiện, Toán thường"
              : "Ôn thi Chuyên Toán từ A–Z"}
          </h1>
          <p className="text-sm text-bm-ink-muted bm-prose">
            {isTrack2
              ? "Thi vào trường chuyên thì chọn trường để ôn bài Toán điều kiện. Thi vào lớp 10 không chuyên thì chọn tỉnh, thành."
              : "Nhập tên trường chuyên bạn muốn thi rồi bấm vào trường đó để vào khoá video tương ứng."}
          </p>
        </header>

        {/* Track 2 segmented toggle (SCHOOL-04) */}
        {isTrack2 && (
          <div
            role="tablist"
            aria-label="Chọn theo trường chuyên hoặc theo tỉnh, thành"
            className="inline-flex max-w-full flex-wrap gap-1 rounded-2xl border-2 border-bm-ink bg-bm-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={track2Mode === "school"}
              onClick={() => {
                setTrack2Mode("school");
                setSearchQuery("");
              }}
              className={cn(
                "min-h-11 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer",
                track2Mode === "school"
                  ? "bg-bm-ink text-bm-white"
                  : "text-bm-ink hover:bg-bm-warm-gray",
              )}
            >
              Toán điều kiện vào trường chuyên
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={track2Mode === "province"}
              onClick={() => {
                setTrack2Mode("province");
                setSearchQuery("");
              }}
              className={cn(
                "min-h-11 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer",
                track2Mode === "province"
                  ? "bg-bm-ink text-bm-white"
                  : "text-bm-ink hover:bg-bm-warm-gray",
              )}
            >
              Toán thường theo tỉnh, thành
            </button>
          </div>
        )}

        {/* Instant search bar (SCHOOL-01) */}
        <BmSearchInput
          size="lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
          placeholder={
            activeMode === "school"
              ? "Nhập tên trường. Ví dụ: ams, khtn, le hong phong"
              : "Nhập tên tỉnh, thành. Ví dụ: ha noi, da nang, tp ho chi minh"
          }
          aria-label={
            activeMode === "school" ? "Tìm trường chuyên" : "Tìm tỉnh, thành"
          }
        />

        {/* Region filter pills (SCHOOL-01) */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Lọc theo miền"
        >
          {REGION_OPTIONS.map((opt) => {
            const active = regionFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setRegionFilter(opt.value)}
                className={cn(
                  "min-h-11 rounded-full px-4 text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-2 border-bm-ink bg-bm-ink text-bm-white"
                    : "border border-bm-line bg-bm-white text-bm-ink hover:border-bm-ink",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Result counter */}
        {!isLoading && (
          <p className="text-sm text-bm-ink-muted">{resultCount} kết quả</p>
        )}

        {/* Loading skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={idx} className="h-24 rounded-card" />
            ))}
          </div>
        )}

        {/* School cards (SCHOOL-02) */}
        {!isLoading && activeMode === "school" && filteredSchools.length > 0 && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchools.map((school) => {
              const isTarget = profile?.target_school_id === school.id;
              const isBusy = selectingKey === school.id;
              return (
                <button
                  key={school.id}
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSelectSchool(school)}
                  className={cn(
                    "group flex min-h-24 w-full items-center justify-between gap-3 rounded-card border bg-bm-white p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                    isTarget
                      ? "border-2 border-bm-ink shadow-hard-s"
                      : "border-bm-line hover:border-bm-ink",
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="font-bold leading-snug text-bm-ink">
                      {school.name}
                    </div>
                    <div className="text-xs text-bm-ink-muted">
                      {school.province_name}
                      {school.total_lessons > 0
                        ? `, ${school.total_lessons} video`
                        : school.courses.length > 0
                          ? `, ${school.courses.length} khoá học`
                          : ", Khoá chung toàn quốc"}
                    </div>
                    {isTarget && (
                      <span className="mt-1 inline-flex items-center rounded-full bg-bm-green-soft px-2.5 py-0.5 text-xs font-semibold text-bm-green">
                        Trường mục tiêu của bạn
                      </span>
                    )}
                  </div>
                  {isBusy ? (
                    <Loader2
                      className="h-4 w-4 shrink-0 animate-spin text-bm-orange-dark"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-bm-orange-dark transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Province cards (SCHOOL-04) */}
        {!isLoading && activeMode === "province" && filteredProvinces.length > 0 && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProvinces.map((province) => {
              const isTarget =
                !profile?.target_school_id &&
                profile?.target_province_code === province.code;
              const isBusy = selectingKey === province.code;
              return (
                <button
                  key={province.code}
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSelectProvince(province)}
                  className={cn(
                    "group flex min-h-24 w-full items-center justify-between gap-3 rounded-card border bg-bm-white p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                    isTarget
                      ? "border-2 border-bm-ink shadow-hard-s"
                      : "border-bm-line hover:border-bm-ink",
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="font-bold leading-snug text-bm-ink">
                      {province.name}
                    </div>
                    <div className="text-xs text-bm-ink-muted">
                      {REGION_LABELS[province.region]}
                      {province.total_lessons > 0
                        ? `, ${province.total_lessons} video`
                        : province.courses.length > 0
                          ? `, ${province.courses.length} khoá học`
                          : ", Khoá chung toàn quốc"}
                    </div>
                    {isTarget && (
                      <span className="mt-1 inline-flex items-center rounded-full bg-bm-green-soft px-2.5 py-0.5 text-xs font-semibold text-bm-green">
                        Tỉnh mục tiêu của bạn
                      </span>
                    )}
                  </div>
                  {isBusy ? (
                    <Loader2
                      className="h-4 w-4 shrink-0 animate-spin text-bm-orange-dark"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-bm-orange-dark transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Empty state with Abu wearing glasses + 2 exits (SCHOOL-03) */}
        {!isLoading && resultCount === 0 && (
          <div className="flex flex-col items-center gap-4 rounded-tile border border-bm-line bg-bm-white p-8 text-center">
            <Abu
              expression="focus"
              size={104}
              title="Mèo Abu đeo kính tìm trường"
            />
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-bm-ink">
                Chưa tìm thấy trường khớp từ khoá
              </h2>
              <p className="text-sm text-bm-ink-muted bm-prose">
                Bạn có thể học ngay khoá chung toàn quốc hoặc gửi đề xuất để thầy cô bổ sung trường của bạn.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={handleOpenNationalFallback}>
                Học khoá chung toàn quốc
              </Button>
              <Button variant="outline" onClick={handleOpenSuggestDialog}>
                Đề xuất thêm trường này
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Suggest school dialog (SCHOOL-03) */}
      <Dialog open={suggestOpen} onOpenChange={setSuggestOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Đề xuất thêm trường</DialogTitle>
            <DialogDescription>
              Nhập tên trường bạn muốn ôn thi. Quản trị viên sẽ xem và bổ sung vào danh sách sớm nhất.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (suggestName.trim().length < 2) {
                toast.error("Vui lòng nhập tên trường tối thiểu 2 ký tự.");
                return;
              }
              suggestMutation.mutate();
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="suggest-school-name">Tên trường *</Label>
              <Input
                id="suggest-school-name"
                value={suggestName}
                onChange={(e) => setSuggestName(e.target.value)}
                placeholder="Ví dụ: THPT chuyên Sơn La"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="suggest-school-province">Tỉnh, thành (tuỳ chọn)</Label>
              <Input
                id="suggest-school-province"
                value={suggestProvince}
                onChange={(e) => setSuggestProvince(e.target.value)}
                placeholder="Ví dụ: Sơn La"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="suggest-school-note">Ghi chú thêm (tuỳ chọn)</Label>
              <Textarea
                id="suggest-school-note"
                value={suggestNote}
                onChange={(e) => setSuggestNote(e.target.value)}
                placeholder="Ví dụ: Ôn Chuyên Toán hoặc Toán điều kiện..."
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSuggestOpen(false)}
              >
                Huỷ
              </Button>
              <Button type="submit" disabled={suggestMutation.isPending}>
                {suggestMutation.isPending ? "Đang gửi..." : "Gửi đề xuất"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}
