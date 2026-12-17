import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProvinceCombobox } from "./ProvinceCombobox";

describe("ProvinceCombobox", () => {
  beforeEach(() => {
    if (!globalThis.ResizeObserver) {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    if (!Element.prototype.scrollIntoView) {
      Element.prototype.scrollIntoView = () => {};
    }
  });

  it("filters provinces accent-insensitively and selects item", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<ProvinceCombobox value="ha-noi" onChange={onChange} />);

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Hà Nội");

    await user.click(trigger);
    const searchInput = await screen.findByPlaceholderText("Tìm tỉnh, thành (không dấu)...");
    await user.type(searchInput, "dak lak");

    const item = await screen.findByText("Đắk Lắk");
    expect(screen.queryByText("TP. Hồ Chí Minh")).not.toBeInTheDocument();

    await user.click(item);
    expect(onChange).toHaveBeenCalledWith("dak-lak");
  });

  it("shows Cả nước option when includeAllOption is true", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<ProvinceCombobox value="all" onChange={onChange} includeAllOption />);

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Cả nước");

    await user.click(trigger);
    expect(await screen.findByRole("option", { name: "Cả nước" })).toBeInTheDocument();
  });
});
