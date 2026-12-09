import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { AuthProvider } from "@/hooks/AuthProvider";
import { useAuth } from "@/hooks/useAuth";

const mocks = vi.hoisted(() => ({
  roleRead: vi.fn(), unsubscribe: vi.fn(),
  authEvent: undefined as undefined | ((event: string, session: unknown) => void),
}));
const session = { access_token: "test-token", user: { id: "test-user" } };
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: {
    getSession: vi.fn(async () => ({ data: { session: { access_token: "test-token", user: { id: "test-user" } } } })),
    onAuthStateChange: vi.fn((callback) => { mocks.authEvent = callback; return { data: { subscription: { unsubscribe: mocks.unsubscribe } } }; }),
  },
  from: vi.fn(() => ({ select: () => ({ eq: mocks.roleRead }) })),
} }));

function Consumer({ id }: { id: string }) {
  const auth = useAuth();
  return <output data-testid={id}>{auth.loading ? "loading" : auth.roles.join(",") || "no roles"}</output>;
}
let navigate: ReturnType<typeof useNavigate>;
function Navigation() { navigate = useNavigate(); return null; }
const mount = () => render(<MemoryRouter initialEntries={["/admin"]}><AuthProvider><Navigation /><Consumer id="a" /><Consumer id="b" /><Consumer id="c" /></AuthProvider></MemoryRouter>);

beforeEach(() => { vi.clearAllMocks(); mocks.roleRead.mockResolvedValue({ data: [{ role: "admin" }], error: null }); });
afterEach(cleanup);
describe("shared sign-in reads", () => {
  it("makes one role read for three consumers and duplicate initial session events", async () => {
    mount();
    await waitFor(() => expect(screen.getByTestId("a")).toHaveTextContent("admin"));
    act(() => { mocks.authEvent?.("INITIAL_SESSION", session); });
    expect(mocks.roleRead).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("c")).toHaveTextContent("admin");
  });
  it("refreshes roles once on navigation", async () => {
    mount();
    await waitFor(() => expect(screen.getByTestId("a")).toHaveTextContent("admin"));
    mocks.roleRead.mockResolvedValue({ data: [{ role: "editor" }], error: null });
    act(() => navigate("/admin/enquiries"));
    await waitFor(() => expect(screen.getByTestId("c")).toHaveTextContent("editor"));
    expect(mocks.roleRead).toHaveBeenCalledTimes(2);
  });
  it("clears roles on sign-out and unsubscribes once", async () => {
    const view = mount();
    await waitFor(() => expect(screen.getByTestId("a")).toHaveTextContent("admin"));
    act(() => { mocks.authEvent?.("SIGNED_OUT", null); });
    expect(screen.getByTestId("a")).toHaveTextContent("no roles");
    view.unmount();
    expect(mocks.unsubscribe).toHaveBeenCalledTimes(1);
  });
});