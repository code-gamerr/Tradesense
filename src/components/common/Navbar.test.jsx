import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";

vi.mock("../../hooks/useAuth", () => ({
  useAuth: vi.fn(),
}));

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import { useAuth } from "../../hooks/useAuth";

describe("Navbar", () => {
  it("should render login and signup links when user is not logged in", () => {
    useAuth.mockReturnValue({ user: null, logout: vi.fn() });

    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    expect(screen.getByText("TradeSense AI")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
    expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
  });

  it("should render navigation links when user is logged in", () => {
    useAuth.mockReturnValue({ 
      user: { name: "John Doe" }, 
      logout: vi.fn() 
    });

    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Add Trade")).toBeInTheDocument();
    expect(screen.getByText("Watchlist")).toBeInTheDocument();
    expect(screen.getByText("Analytics")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("should call logout and navigate when logout button is clicked", async () => {
    const mockLogout = vi.fn(() => Promise.resolve());
    useAuth.mockReturnValue({ 
      user: { name: "John Doe" }, 
      logout: mockLogout 
    });

    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const logoutButton = screen.getByText("Logout");
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
    await vi.waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  it("should have correct links for authenticated user", () => {
    useAuth.mockReturnValue({ 
      user: { name: "John Doe" }, 
      logout: vi.fn() 
    });

    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const dashboardLink = screen.getByText("Dashboard").closest("a");
    const addTradeLink = screen.getByText("Add Trade").closest("a");
    const watchlistLink = screen.getByText("Watchlist").closest("a");
    const analyticsLink = screen.getByText("Analytics").closest("a");

    expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    expect(addTradeLink).toHaveAttribute("href", "/add-trade");
    expect(watchlistLink).toHaveAttribute("href", "/watchlist");
    expect(analyticsLink).toHaveAttribute("href", "/analytics");
  });
});
