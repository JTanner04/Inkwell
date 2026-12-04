import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { beforeEach, expect, test, vi } from "vitest";
import { PostEditor } from "../PostEditor.jsx";

import { AuthProvider } from "../AuthProvider";
import { saveToken, saveUser } from "../../lib/auth";
beforeEach(() => {
  localStorage.clear(); saveToken("test-token"); saveUser({ id: "u1", displayName: "Ada" }); globalThis.fetch = vi.fn();
});
function Wrapper({ children }) { return <AuthProvider><MemoryRouter initialEntries={["/write"]}><Routes><Route path="/write" element={children} /><Route path="/login" element={<p>Login page</p>} /><Route path="/" element={<p>Feed page</p>} /></Routes></MemoryRouter></AuthProvider>; }

test("shows an error message anchored to the form when publishing fails", async () => {
  globalThis.fetch.mockResolvedValue({ ok: false, json: async () => ({ error: { message: "Could not publish the post." } }) });
  const user = userEvent.setup();
  render(<PostEditor />, { wrapper: Wrapper });
  await user.type(screen.getByLabelText(/title/i), "A post title");
  await user.type(screen.getByLabelText(/body/i), "Some content");
  await user.click(screen.getByRole("button", { name: /publish/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not publish the post.");
});

test("signed-out users go to login", async () => {
  localStorage.clear(); render(<PostEditor />, { wrapper: Wrapper });
  expect(await screen.findByText("Login page")).toBeInTheDocument();
  expect(globalThis.fetch).not.toHaveBeenCalled();
});
test("expired publishing token clears the session and goes to login", async () => {
  globalThis.fetch.mockResolvedValue({ status: 401, ok: false });
  render(<PostEditor />, { wrapper: Wrapper });
  await userEvent.type(screen.getByLabelText("Title"), "Hello");
  await userEvent.type(screen.getByLabelText("Body"), "World");
  await userEvent.click(screen.getByRole("button", { name: "Publish" }));
  expect(await screen.findByText("Login page")).toBeInTheDocument();
  expect(localStorage.getItem("inkwell_access_token")).toBeNull();
  expect(localStorage.getItem("inkwell_user")).toBeNull();
  expect(JSON.parse(globalThis.fetch.mock.calls[0][1].body)).toEqual({ title: "Hello", body: "World" });
});
