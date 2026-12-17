import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "@/contexts/AuthContext";
import {
  DEFAULT_SCORE_THRESHOLDS,
  fetchScoreThresholds,
  resetScoreThresholdsToDefault,
  updateScoreThresholds,
} from "@/lib/api/score-thresholds";

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/hooks/useHandwritingFont", () => ({
  useHandwritingFont: vi.fn(),
}));

vi.mock("@/lib/api/score-thresholds", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api/score-thresholds")>();
  return {
    ...actual,
    fetchScoreThresholds: vi.fn(),
    updateScoreThresholds: vi.fn(),
    resetScoreThresholdsToDefault: vi.fn(),
  };
});

import ThresholdsAdminPage from "./ThresholdsAdminPage";

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ThresholdsAdminPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("ThresholdsAdminPage (/quan-tri/nguong-mau)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "admin-1" },
      profile: { id: "admin-1", role: "admin" },
    } as never);
    vi.mocked(fetchScoreThresholds).mockResolvedValue([...DEFAULT_SCORE_THRESHOLDS]);
    vi.mocked(updateScoreThresholds).mockResolvedValue([...DEFAULT_SCORE_THRESHOLDS]);
    vi.mocked(resetScoreThresholdsToDefault).mockResolvedValue([...DEFAULT_SCORE_THRESHOLDS]);
  });

  it("renders all 4 tiers, updates live preview on edit, and saves configuration", async () => {
    const user = userEvent.setup();
    renderPage();

    expect(await screen.findByText("Dưới 50%")).toBeInTheDocument();
    expect(screen.getByText("Từ 50% đến dưới 65%")).toBeInTheDocument();
    expect(screen.getByText("Từ 65% đến dưới 80%")).toBeInTheDocument();
    expect(screen.getByText("Từ 80% đến 100%")).toBeInTheDocument();

    const orangeLabelInput = screen.getByDisplayValue("Đang tiến bộ");
    await user.clear(orangeLabelInput);
    await user.type(orangeLabelInput, "Tiến bộ rõ rệt");

    expect(screen.getByText("Tiến bộ rõ rệt")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Lưu cấu hình/i }));

    await waitFor(() => {
      expect(updateScoreThresholds).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            tier: "orange",
            label: "Tiến bộ rõ rệt",
          }),
        ]),
        "admin-1",
      );
    });
  });

  it("resets configuration to §5.2 defaults after confirmation", async () => {
    const user = userEvent.setup();
    renderPage();

    await screen.findByText("Dưới 50%");

    await user.click(screen.getByRole("button", { name: /Khôi phục mặc định/i }));
    await user.click(await screen.findByRole("button", { name: /^Khôi phục$/i }));

    await waitFor(() => {
      expect(resetScoreThresholdsToDefault).toHaveBeenCalledWith("admin-1");
    });
  });
});
