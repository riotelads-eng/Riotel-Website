// Click-through test, injected by tools/serve.js on ?debug=flow. Clicks through the main journeys and writes
// "FLOW OK" or "FLOW FAIL: ..." into the page title (read by headless Edge --dump-dom).
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const log = [];
  const expect = (what, got, want) => { if (got !== want) log.push(`${what}: got ${got}, want ${want}`); };
  const click = el => { if (!el) throw new Error("missing element"); el.click(); };
  await wait(1300);
  try {
    // 1. phone card → detail page → close
    click(document.querySelector("#phoneGrid .phone-card"));
    await wait(1300);
    expect("phone open", location.pathname, "/products/phones/roks/");
    expect("phone panel", document.getElementById("phPanel").classList.contains("open"), true);
    click(document.getElementById("phClose"));
    await wait(1300);
    expect("phone close", location.pathname, "/");
    expect("phone panel closed", document.getElementById("phPanel").classList.contains("open"), false);
    // 2. accessory category → product → back → close
    click(document.querySelector('.acc-card[data-cat="chargers"]'));
    await wait(1300);
    expect("category open", location.pathname, "/products/chargers/");
    click(document.querySelector("#pGrid .pcard:not(.soon)"));
    await wait(1300);
    expect("product open", location.pathname, "/products/chargers/hc-12-prime/");
    history.back();
    await wait(1300);
    expect("back to category", location.pathname, "/products/chargers/");
    expect("product closed", document.getElementById("phPanel").classList.contains("open"), false);
    expect("category still open", document.getElementById("panel").classList.contains("open"), true);
    click(document.getElementById("pClose"));
    await wait(1300);
    expect("category close", location.pathname, "/");
    // 3. footer product link opens in place
    click(document.querySelector('footer a[href="/products/data-cables/"]'));
    await wait(1300);
    expect("footer link", location.pathname, "/products/data-cables/");
    expect("cables panel", document.getElementById("pTitle").textContent.includes("Data"), true);
    click(document.getElementById("pClose"));
    await wait(1300);
    // 4. "Enquire" on a detail page goes to the contact form
    click(document.querySelectorAll("#phoneGrid .phone-card")[3]);
    await wait(1300);
    click(document.querySelector('#phPanel a[href="#contact"]'));
    await wait(1300);
    expect("enquire closes panel", document.getElementById("phPanel").classList.contains("open"), false);
    expect("enquire address", location.pathname, "/");
    // 5. FAQ opens one answer at a time
    const ds = document.querySelectorAll("#faqList details");
    expect("faq count", ds.length > 5, true);
    ds[0].open = true; await wait(100); ds[1].open = true; await wait(200);
    expect("faq one open", document.querySelectorAll("#faqList details[open]").length, 1);
    // 6. search filter
    const q = document.getElementById("phoneQ");
    q.value = "4g"; q.dispatchEvent(new Event("input", { bubbles: true }));
    await wait(200);
    const shown = [...document.querySelectorAll("#phoneGrid .phone-card")].filter(c => c.offsetParent !== null).length;
    expect("search 4g", shown, 1);
    q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true }));
    await wait(300);
    // 7. close → open again: everything faded on closing must be visible again, nothing left behind
    const op = sel => getComputedStyle(document.querySelector(sel)).opacity;
    for (let round = 0; round < 2; round++) {
      click(document.querySelector("#phoneGrid .phone-card"));
      await wait(2600);
      expect(`reopen ${round} title visible`, op("#phTitle"), "1");
      expect(`reopen ${round} features visible`, op("#phBody"), "1");
      expect(`reopen ${round} photo visible`, document.getElementById("phImg").style.visibility, "");
      click(document.getElementById("phClose"));
      await wait(1300);
    }
    click(document.querySelector('.acc-card[data-cat="earbuds"]'));
    await wait(1300);
    click(document.getElementById("pClose"));
    await wait(1300);
    click(document.querySelector('.acc-card[data-cat="earbuds"]'));
    await wait(2600);
    expect("category reopen title visible", op("#pTitle"), "1");
    expect("category reopen picture visible", document.getElementById("pHeroImg").style.visibility, "");
    click(document.getElementById("pClose"));
    await wait(1300);
    expect("no flying copies left", document.querySelectorAll(".p-fly").length, 0);
  } catch (err) { log.push("error: " + err.message); }
  document.title = log.length ? "FLOW FAIL: " + log.join(" | ") : "FLOW OK";
})();
