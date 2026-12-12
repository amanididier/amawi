import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/amawi/ThemeToggle";

describe("theme selection", () => {
  it("switches from dark to light", () => {
    const onChange = vi.fn();
    render(<ThemeToggle theme="dark" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Light mode" }));
    expect(onChange).toHaveBeenCalledWith("light");
  });
  it("switches from light to dark", () => {
    const onChange = vi.fn();
    render(<ThemeToggle theme="light" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Dark mode" }));
    expect(onChange).toHaveBeenCalledWith("dark");
  });
});
