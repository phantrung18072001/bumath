---
phase: 25-cong-khai-va-tai-khoan
plan: 03
subsystem: guest-free-preview
tags: [free-preview, course-detail, lesson-form, video-player, v2-theme]
requires:
  - phase: 25-01
    provides: "lessons.is_free_preview column, anon lessons_view, fetchFirstFreePreviewTarget"
provides:
  - "useFreePreviewLink hook for public Trial CTAs"
  - "Admin 'Cho học thử miễn phí' Switch in LessonInlineForm"
  - "Guest free-preview playback inside /khoa-hoc/:courseSlug via BmVideoFrame + VideoPlayer"
key-files:
  created:
    - src/hooks/useFreePreviewLink.ts
  modified:
    - src/components/admin/LessonInlineForm.tsx
    - src/components/student/LessonSidebar.tsx
    - src/pages/student/CourseDetailPage.tsx
    - src/pages/student/CourseDetailPage.test.tsx
metrics:
  completed: 2026-12-17
---

# Phase 25 Plan 03: Free-Preview Playback & Admin Toggle Summary

Added `useFreePreviewLink` hook, admin `"Cho học thử miễn phí"` switch in `LessonInlineForm`, `previewMode` badges/lock indicators in `LessonSidebar`, and guest free-preview video playback inside `CourseDetailPage` (`/khoa-hoc/:courseSlug`) with v2 registration CTAs while keeping non-preview lessons locked.

## Verification

- `yarn test:fast src/pages/student/CourseDetailPage.test.tsx`: 1/1 file, 6 passed (`5 todo` pre-existing Phase 13 placeholders).
