import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { build } from "vite";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost:5174/",
});
for (const key of [
  "window",
  "document",
  "location",
  "localStorage",
  "HTMLElement",
  "HTMLDialogElement",
  "Event",
  "HashChangeEvent",
  "MutationObserver",
  "Node",
  "getComputedStyle",
])
  if (dom.window[key])
    Object.defineProperty(globalThis, key, {
      value: dom.window[key],
      configurable: true,
      writable: true,
    });
Object.defineProperty(globalThis, "navigator", {
  value: dom.window.navigator,
  configurable: true,
});
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
dom.window.scrollTo = () => {};
dom.window.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
dom.window.HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new dom.window.Event("close"));
};
const { render, screen, fireEvent, act, cleanup, within } =
  await import("@testing-library/react");
const React = await import("react");
const buildDir = await mkdtemp(join(process.cwd(), ".test-build-"));
await build({
  configFile: false,
  plugins: [react()],
  logLevel: "error",
  build: {
    ssr: "src/App.tsx",
    outDir: buildDir,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "app.mjs" } },
  },
});
const { default: App } = await import(
  pathToFileURL(join(buildDir, "app.mjs")).href
);
const { modules, sourceById } = await import("../src/content.ts");
async function go(path) {
  await act(async () => {
    location.hash = `#/${path}`;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
}
async function clickTab(name) {
  await act(async () =>
    fireEvent.click(screen.getByRole("tab", { name, exact: true })),
  );
}
try {
  await test("all pages and every module section render; sources and activities are fully populated", async () => {
    cleanup();
    render(React.createElement(App));
    assert.ok(screen.getByRole("heading", { name: /There’s a world/ }));
    for (const path of ["methodology", "glossary", "references", "teachers"]) {
      await go(path);
      assert.ok(screen.getAllByRole("heading", { level: 1 }).length > 0);
    }
    await go("glossary");
    fireEvent.change(screen.getByLabelText("Search glossary"), {
      target: { value: "implicature" },
    });
    assert.ok(screen.getByText("Implicature", { selector: "dt" }));
    assert.equal(document.querySelectorAll(".glossary-grid>div").length, 1);
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    assert.ok(document.querySelectorAll(".glossary-grid>div").length > 20);
    await go("home");
    fireEvent.click(screen.getByRole("switch", { name: "Teacher mode" }));
    for (const m of modules) {
      await go(`module/${m.id}`);
      assert.ok(screen.getByRole("heading", { name: m.topic, level: 1 }));
      await clickTab("Read & decode");
      assert.ok(screen.getByText(`“${m.quote}”`));
      assert.ok(screen.getByText(m.adapted));
      assert.ok(
        document.querySelector(`a[href="${sourceById(m.sourceId).url}"]`),
      );
      await clickTab("Activities");
      assert.equal(document.querySelectorAll(".activity").length, 6);
      assert.equal(document.querySelectorAll(".reading-stages li").length, 3);
      assert.ok(screen.getByText(m.activities[0].prompt));
      await clickTab("Assessment & reflection");
      assert.equal(screen.getAllByRole("radio").length, 9);
      await clickTab("Teacher notes");
      assert.ok(screen.getByRole("heading", { name: "Objective answer key" }));
    }
    cleanup();
  });
  await test("writing persists, quiz feedback works, completion is gated and reset is isolated", async () => {
    cleanup();
    localStorage.clear();
    await go("module/1");
    render(React.createElement(App));
    await clickTab("Assessment & reflection");
    assert.ok(
      screen.getByRole("button", { name: /I reviewed my work/ }).disabled,
    );
    await clickTab("Activities");
    for (let i = 0; i < modules[0].activities.length; i++)
      fireEvent.change(document.getElementById(`activity-1-${i}`), {
        target: {
          value: `Response ${i}: I interpreted the wording using contextual evidence.`,
        },
      });
    fireEvent.click(
      screen.getByRole("button", { name: "Idioms", exact: true }),
    );
    assert.ok(screen.getByText(/The imagined physical barrier/));
    await clickTab("Assessment & reflection");
    for (let i = 0; i < 3; i++) {
      const group = screen.getAllByRole("group")[i];
      fireEvent.click(
        within(group).getAllByRole("radio")[modules[0].quiz[i].answer],
      );
    }
    assert.equal(screen.getAllByText("Correct.", { exact: true }).length, 3);
    fireEvent.change(screen.getByLabelText("Your assessment response"), {
      target: {
        value:
          "The repair image connects social relations with a physical object.",
      },
    });
    fireEvent.change(screen.getByLabelText("Your reflection"), {
      target: {
        value:
          "My first association changed after I considered the contextual evidence.",
      },
    });
    assert.equal(
      screen.getByRole("button", { name: /I reviewed my work/ }).disabled,
      false,
    );
    fireEvent.click(screen.getByRole("button", { name: /I reviewed my work/ }));
    assert.ok(screen.getByRole("button", { name: "Reopen module" }));
    assert.equal(
      JSON.parse(localStorage.getItem("beyond-words:v1")).modules["1"].complete,
      true,
    );
    cleanup();
    const { default: ReloadedApp } = await import(
      pathToFileURL(join(buildDir, "app.mjs")).href + "?reload"
    );
    render(React.createElement(ReloadedApp));
    await clickTab("Assessment & reflection");
    assert.ok(screen.getByRole("button", { name: "Reopen module" }));
    await go("module/2");
    await clickTab("Activities");
    fireEvent.change(
      screen.getByLabelText("Your response", { selector: "#activity-2-0" }),
      {
        target: {
          value: "This response belongs to module two and should be preserved.",
        },
      },
    );
    await go("module/1");
    await clickTab("Activities");
    assert.match(document.getElementById("activity-1-0").value, /Response 0/);
    fireEvent.click(screen.getByRole("button", { name: "Reset this module" }));
    assert.ok(screen.getByRole("dialog").open);
    fireEvent.click(screen.getByRole("button", { name: "Keep my work" }));
    assert.match(document.getElementById("activity-1-0").value, /Response 0/);
    fireEvent.click(screen.getByRole("button", { name: "Reset this module" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Reset module", exact: true }),
    );
    assert.equal(document.getElementById("activity-1-0").value, "");
    assert.equal(
      JSON.parse(localStorage.getItem("beyond-words:v1")).modules["1"].complete,
      false,
    );
    assert.match(
      JSON.parse(localStorage.getItem("beyond-words:v1")).modules["2"].answers[
        "activity-0"
      ],
      /module two/,
    );
    cleanup();
  });
  await test("decoder, colour context, scenario branches, claim builder and mobile navigation respond", async () => {
    cleanup();
    await go("module/3");
    render(React.createElement(App));
    await clickTab("Activities");
    fireEvent.click(
      screen.getByRole("button", { name: "World Bicycle Day", exact: true }),
    );
    assert.ok(screen.getByText(/A quasi-heortonym in the course model/));
    await go("module/4");
    await clickTab("Activities");
    fireEvent.change(
      screen.getByLabelText("Keep the colour. Change the context."),
      { target: { value: "scarf" } },
    );
    assert.ok(screen.getByText(/simply be a clothing choice/));
    await go("module/5");
    await clickTab("Activities");
    for (const line of [
      "“So you do not want to rehearse.”",
      "“Would seven work? We could start in the practice room.”",
      "“Great. See you at six.”",
    ]) {
      fireEvent.click(screen.getByRole("button", { name: line, exact: true }));
      fireEvent.click(
        screen.getByRole("button", { name: "Reveal a possible next turn" }),
      );
      assert.ok(
        document
          .querySelector(".scenario-feedback")
          .textContent.includes("Sam:"),
      );
    }
    await go("module/6");
    await clickTab("Activities");
    fireEvent.change(screen.getByLabelText("Scope"), {
      target: { value: "among these participants" },
    });
    assert.ok(
      screen.getByText(
        "Museum tasks may support cultural interpretation among these participants.",
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    assert.ok(document.querySelector(".sidebar.is-open"));
    fireEvent.click(document.querySelector(".mobile-close"));
    assert.ok(!document.querySelector(".sidebar.is-open"));
    cleanup();
  });
  await test("teacher controls, keyboard tabs, print action and journal downloads work", async () => {
    cleanup();
    await go("teachers");
    render(React.createElement(App));
    let printed = false;
    window.print = () => {
      printed = true;
    };
    fireEvent.click(screen.getByRole("button", { name: "Print lesson pack" }));
    assert.ok(printed);
    assert.equal(document.querySelectorAll(".print-module").length, 6);
    assert.equal(
      document.querySelectorAll(".print-module .authentic-pair").length,
      6,
    );
    fireEvent.change(screen.getByLabelText("Lesson plan"), {
      target: { value: "6" },
    });
    assert.ok(
      document
        .querySelector(".screen-teacher")
        .textContent.includes("From a bold claim to a careful argument"),
    );
    const downloads = [];
    let blob;
    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;
    const originalClick = dom.window.HTMLAnchorElement.prototype.click;
    URL.createObjectURL = (value) => {
      blob = value;
      return "blob:local-test";
    };
    URL.revokeObjectURL = () => {};
    dom.window.HTMLAnchorElement.prototype.click = function () {
      downloads.push({ name: this.download, blob });
    };
    try {
      fireEvent.click(
        screen.getByRole("button", { name: "Export learning journal" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Back up progress" }));
      assert.equal(downloads[0].name, "BEYOND_WORDS_LEARNING_JOURNAL.txt");
      assert.match(await downloads[0].blob.text(), /MODULE 6/);
      assert.equal(downloads[1].name, "beyond-words-progress.json");
      assert.equal(JSON.parse(await downloads[1].blob.text()).version, 1);
    } finally {
      URL.createObjectURL = originalCreate;
      URL.revokeObjectURL = originalRevoke;
      dom.window.HTMLAnchorElement.prototype.click = originalClick;
    }
    const toggle = screen.getByRole("switch", { name: "Teacher mode" });
    if (toggle.getAttribute("aria-checked") === "false")
      fireEvent.click(toggle);
    await go("module/1");
    await clickTab("Teacher notes");
    fireEvent.click(screen.getByRole("switch", { name: "Teacher mode" }));
    assert.equal(screen.queryByRole("tab", { name: "Teacher notes" }), null);
    const first = screen.getByRole("tab", { name: "Start here" });
    assert.equal(first.getAttribute("aria-selected"), "true");
    fireEvent.keyDown(first, { key: "ArrowRight" });
    assert.equal(
      screen
        .getByRole("tab", { name: "Read & decode" })
        .getAttribute("aria-selected"),
      "true",
    );
    cleanup();
  });
  await test("every module has a working situation explorer, saved reasoning and guided resources", async () => {
    cleanup();
    await go("module/1");
    render(React.createElement(App));
    for (const m of modules) {
      await go(`module/${m.id}`);
      await clickTab("Start here");
      assert.ok(
        document.querySelectorAll(".worked-example").length >=
          2 * m.input.length,
      );
      await clickTab("Situations & choices");
      const selector = screen.getByLabelText("Choose a situation");
      assert.equal(selector.options.length, m.situations.length);
      for (const c of m.situations) {
        fireEvent.change(selector, { target: { value: c.id } });
        assert.ok(screen.getByText(c.context, { exact: false }));
        fireEvent.click(
          screen.getByRole("button", { name: c.response, exact: true }),
        );
        assert.ok(screen.getAllByText(c.reason, { exact: false }).length > 0);
        fireEvent.click(
          screen.getByRole("button", { name: "Change the setting" }),
        );
        assert.ok(screen.getByText(c.changedReason, { exact: false }));
        fireEvent.change(
          screen.getByLabelText("Your reasoning and revised response"),
          {
            target: {
              value: `My interpretation of ${c.id} uses the relationship and timing.`,
            },
          },
        );
      }
      await clickTab("Activities");
      assert.equal(document.querySelectorAll(".role-cards").length, 3);
      await clickTab("Module resources");
      assert.equal(
        document.querySelectorAll(".resource-guide").length,
        m.resourceGuides.length,
      );
      for (const guide of m.resourceGuides) {
        assert.ok(
          document.querySelector(`a[href="${sourceById(guide.sourceId).url}"]`),
        );
        assert.ok(screen.getByText(guide.apply));
      }
      await clickTab("Situations & choices");
      assert.match(
        screen.getByLabelText("Your reasoning and revised response").value,
        /relationship and timing/,
      );
    }
    const saved = JSON.parse(localStorage.getItem("beyond-words:v1"));
    assert.ok(saved.modules["5"].answers["case-professor-first-note"]);
    cleanup();
  });
} finally {
  cleanup();
  await rm(buildDir, { recursive: true, force: true });
  dom.window.close();
}
