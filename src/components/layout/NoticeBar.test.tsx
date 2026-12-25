import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { NoticeBar } from "./NoticeBar";

let host: HTMLDivElement;
let root: Root;

function show() {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<NoticeBar />));
}

function hide() {
  act(() => root.unmount());
  host.remove();
}

describe("NoticeBar", () => {
  beforeEach(() => localStorage.clear());
  afterEach(hide);

  it("tells visitors that submissions are paused", () => {
    show();
    expect(host.textContent).toContain("submissions are paused");
  });

  it("closes, and stays closed on the next visit", () => {
    show();
    act(() => host.querySelector("button")!.click());
    expect(host.textContent).toBe("");

    hide();
    show();
    expect(host.textContent).toBe("");
  });
});
