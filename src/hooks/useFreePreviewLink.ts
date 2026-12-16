import { useQuery } from "@tanstack/react-query";
import { fetchFirstFreePreviewTarget } from "@/lib/api/lessons";

export function useFreePreviewLink() {
  const { data } = useQuery({
    queryKey: ["first-free-preview-lesson"],
    queryFn: fetchFirstFreePreviewTarget,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return {
    href: data ? `/khoa-hoc/${data.courseSlug}?lesson=${data.lessonId}` : "/danh-muc",
    hasTrial: !!data,
    target: data ?? null,
  };
}
