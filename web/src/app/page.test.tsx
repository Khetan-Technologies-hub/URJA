import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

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

describe("Home", () => {
  it("renders the URJA journey and four era links", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: /Every champion begins somewhere/ }),
    ).toBeInTheDocument();

    for (const era of ["AADI", "VIRASAT", "UDAAN", "VIJAY"]) {
      expect(
        screen.getByRole("link", { name: new RegExp(era) }),
      ).toBeInTheDocument();
    }
  });
});
