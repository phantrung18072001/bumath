import { render, screen } from "@testing-library/react";
import { RouteLoadingFallback } from "./RouteLoadingFallback";

describe("RouteLoadingFallback", () => {
  it("renders accessible loading status", () => {
    render(<RouteLoadingFallback />);

    expect(screen.getByRole("status", { name: "Đang tải nội dung" })).toBeInTheDocument();
    expect(screen.getByText("Đang tải nội dung...")).toBeInTheDocument();
  });
});
