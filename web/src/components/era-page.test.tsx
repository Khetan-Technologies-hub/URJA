import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EraPage } from "./era-page";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("EraPage", () => {
  it("shows the heritage sports, legends, and past-edition destinations", () => {
    render(<EraPage slug="virasat" />);

    expect(screen.getByText(/Kabaddi, kho-kho & mallakhamb/)).toBeInTheDocument();
    expect(screen.getByText("The people behind the moments")).toBeInTheDocument();
    expect(screen.getByText("Past editions")).toBeInTheDocument();
  });

  it("explains prediction locks, attendance verification, and points features", () => {
    render(<EraPage slug="vijay" />);

    expect(screen.getByText(/Predictions lock at match start/)).toBeInTheDocument();
    expect(screen.getByText(/verified by photo and location/)).toBeInTheDocument();
    expect(screen.getByText("LEADERBOARD")).toBeInTheDocument();
    expect(screen.getByText("REDEEM FOR GOODIES")).toBeInTheDocument();
  });
});
