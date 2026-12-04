import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { beforeEach, afterEach, test, expect, vi } from "vitest";
import { AuthProvider } from "../AuthProvider";
import { NavBar } from "../NavBar";
import { RegisterForm } from "../RegisterForm";
import { LoginForm } from "../LoginForm";
import { PostCard } from "../PostCard";
import { Feed } from "../Feed";

beforeEach(() => { localStorage.clear(); globalThis.fetch = vi.fn(); });
afterEach(cleanup);
function renderAccount(path = "/register") {
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><NavBar /><Routes>
    <Route path="/register" element={<RegisterForm />} /><Route path="/login" element={<LoginForm />} />
    <Route path="/" element={<p>Feed page</p>} />
  </Routes></MemoryRouter></AuthProvider>);
}
async function submitRegister(password = "correcthorse") {
  await userEvent.type(screen.getByLabelText("Display name"), "Ada");
  await userEvent.type(screen.getByLabelText("Email"), "ada@example.com");
  await userEvent.type(screen.getByLabelText("Password"), password);
  await userEvent.click(screen.getByRole("button", { name: "Register" }));
}
test("register signs in, updates navigation immediately, and logout clears both keys", async () => {
  globalThis.fetch.mockResolvedValue({ ok: true, json: async () => ({ user: { id: "u1", displayName: "Ada", email: "private" }, accessToken: "token" }) });
  renderAccount();
  expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Write" })).toBeNull();
  await submitRegister();
  expect(await screen.findByText("Feed page")).toBeInTheDocument();
  expect(screen.getByText("Signed in as Ada")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Write" })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("inkwell_user"))).toEqual({ id: "u1", displayName: "Ada" });
  expect(globalThis.fetch).toHaveBeenCalledWith("/api/auth/register", expect.objectContaining({ body: JSON.stringify({ email: "ada@example.com", displayName: "Ada", password: "correcthorse" }) }));
  await userEvent.click(screen.getByRole("button", { name: "Log out" }));
  expect(screen.getByRole("link", { name: "Register" })).toBeInTheDocument();
  expect(localStorage.getItem("inkwell_user")).toBeNull();
  expect(localStorage.getItem("inkwell_access_token")).toBeNull();
});
test("registration displays duplicate-email error", async () => {
  globalThis.fetch.mockResolvedValue({ ok: false, json: async () => ({ error: { message: "This email is already registered." } }) });
  renderAccount(); await submitRegister();
  expect(await screen.findByRole("alert")).toHaveTextContent("This email is already registered.");
  expect(localStorage.getItem("inkwell_access_token")).toBeNull();
});
test("registration requires at least eight password characters", async () => {
  renderAccount(); await submitRegister("1234567");
  expect(await screen.findByRole("alert")).toHaveTextContent("Password must be at least 8 characters.");
  expect(globalThis.fetch).not.toHaveBeenCalled();
});
test("login immediately updates shared navigation", async () => {
  globalThis.fetch.mockResolvedValue({ ok: true, json: async () => ({ user: { id: "u1", displayName: "Ada" }, accessToken: "token" }) });
  renderAccount("/login");
  await userEvent.type(screen.getByLabelText("Email"), "ada@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "correcthorse");
  await userEvent.click(screen.getByRole("button", { name: "Log In" }));
  expect(await screen.findByText("Signed in as Ada")).toBeInTheDocument();
  expect(screen.getByText("Feed page")).toBeInTheDocument();
});
test.each(["{broken", "null", '"invalid"'])("corrupt stored user %s recovers signed out", (raw) => {
  localStorage.setItem("inkwell_user", raw); localStorage.setItem("inkwell_access_token", "stale");
  renderAccount("/");
  expect(screen.getByRole("link", { name: "Log in" })).toBeInTheDocument();
  expect(localStorage.getItem("inkwell_access_token")).toBeNull();
});
test("post card shows author and a semantic publication date", () => {
  render(<ul><PostCard post={{ title: "Hello", body: "World", author: { displayName: "Ada" }, publishedAt: "2026-12-01T12:00:00Z" }} /></ul>);
  expect(screen.getByText(/By Ada/)).toBeInTheDocument();
  expect(document.querySelector("time")).toHaveAttribute("dateTime", "2026-12-01T12:00:00Z");
});
test("failed feed requests show an error and stop loading", async () => {
  globalThis.fetch.mockResolvedValue({ ok: false, status: 500 });
  render(<MemoryRouter><Feed /></MemoryRouter>);
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not load posts.");
  expect(screen.queryByText(/Loading posts/)).toBeNull();
});
