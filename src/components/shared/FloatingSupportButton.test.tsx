import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { FloatingSupportButton } from "./FloatingSupportButton";
import { BRAND_CONFIG } from "@/lib/config/brand";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <FloatingSupportButton />
    </MemoryRouter>,
  );
}

describe("FloatingSupportButton", () => {
  it("renders floating Hỗ trợ button on normal routes", () => {
    renderAt("/");
    expect(screen.getByRole("button", { name: "Hỗ trợ" })).toBeInTheDocument();
  });

  it("opens dialog with Zalo and locked Facebook links from config", async () => {
    const user = userEvent.setup();
    renderAt("/khoa-hoc");

    await user.click(screen.getByRole("button", { name: "Hỗ trợ" }));

    const dialog = screen.getByRole("dialog", { name: `Hỗ trợ ${BRAND_CONFIG.name}` });
    expect(dialog).toBeInTheDocument();

    const zaloLink = screen.getByRole("link", { name: /chat zalo/i });
    expect(zaloLink).toHaveAttribute("href", "https://zalo.me/0379172879");
    expect(zaloLink).toHaveTextContent(BRAND_CONFIG.support.phoneDisplay);

    const fbLink = screen.getByRole("link", { name: /facebook trang chủ/i });
    expect(fbLink).toHaveAttribute(
      "href",
      "https://www.facebook.com/profile.php?id=61580702137180",
    );
  });

  it("closes dialog on Escape and restores focus to trigger", async () => {
    const user = userEvent.setup();
    renderAt("/quan-tri/nguoi-dung");

    const trigger = screen.getByRole("button", { name: "Hỗ trợ" });
    await user.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("hides automatically on focused exam room route", () => {
    const { container } = renderAt("/de-thi/session-1");
    expect(container.firstChild).toBeNull();
    expect(screen.queryByRole("button", { name: "Hỗ trợ" })).not.toBeInTheDocument();
  });
});
