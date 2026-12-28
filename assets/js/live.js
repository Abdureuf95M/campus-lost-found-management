// Connects portal and admin pages to the PHP API
const base = document.body.dataset.basePath || (location.pathname.includes("/admin/") ? ".." : ".");
const page = location.pathname.split("/").pop();
const isAdmin = location.pathname.includes("/admin/");

async function api(path, body) {
  const res = await fetch(`${base}/api/${path}`, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
function el(tag, text, parent) {
  const node = document.createElement(tag);
  node.textContent = text ?? "";
  parent.appendChild(node);
  return node;
}
function table(root, title, rows, cols, actions) {
  el("h2", title, root);
  if (!rows.length) return el("p", "Nothing here yet.", root);
  const wrap = el("div", "", root);
  wrap.style.overflowX = "auto";
  const t = el("table", "", wrap);
  t.style.width = "100%";
  const head = el("tr", "", t);
  cols.forEach((c) => el("th", c.replace(/_/g, " "), head));
  rows.forEach((row) => {
    const tr = el("tr", "", t);
    cols.forEach((c) => el("td", row[c], tr));
    if (!actions) return;
    const td = el("td", "", tr);
    actions(row).forEach(([label, path, body]) => {
      el("button", label, td).onclick = async () => {
        try { await api(path, body); location.reload(); } catch (e) { alert(e.message); }
      };
    });
  });
}

// Report forms (runs before the old prototype handler)
document.addEventListener("submit", async (event) => {
  const type = { "report-lost-form": "lost", "report-found-form": "found" }[event.target.id];
  if (!type) return;
  event.preventDefault();
  event.stopPropagation();
  const v = (id) => document.getElementById(id)?.value.trim() || "";
  try {
    await api("items.php", {
      report_type: type, name: v("item-name"), category: v("item-category"), location: v("item-location"), event_date: v("item-date"),
      public_summary: [v("item-color"), v("item-brand"), v("item-description")].filter(Boolean).join(". "),
      private_details: v("item-private-info")
    });
    location.href = "my-reports.html";
  } catch (e) { alert(e.message); }
}, true);

document.addEventListener("DOMContentLoaded", async () => {
  let me;
  try { me = await api("auth.php?action=me"); } catch { return location.replace(`${base}/login.html`); }
  if (isAdmin && me.role !== "admin") return location.replace(`${base}/dashboard.html`);

  const main = document.querySelector("main");
  const out = el("button", `Log out (${me.full_name})`, main);
  out.onclick = async () => { await api("auth.php?action=logout", {}); location.href = `${base}/login.html`; };
  if (page.startsWith("report-")) return;

  main.replaceChildren(out);
  const scope = isAdmin ? "admin" : "mine";
  if (page === "manage-users.html") return table(main, "Users", await api("auth.php?action=users"), ["full_name", "email", "phone", "account_type", "role"]);
  if (page !== "my-claims.html" && page !== "manage-claims.html") {
    const cols = ["id", "report_type", "name", "location", "event_date", "status"];
    if (isAdmin) cols.push("public_summary", "private_details");
    table(main, "Reports", await api(`items.php?scope=${scope}`), cols, isAdmin && ((r) =>
      ["APPROVED", "REJECTED", "RETURNED"].map((s) => [s, "items.php?action=status", { id: r.id, status: s }])));
  }
  if (page !== "my-reports.html" && page !== "manage-reports.html") {
    const cols = ["id", "item_name", "location", "status", "admin_notes"];
    if (isAdmin) cols.push("proof");
    table(main, "Claims", await api(`claims.php?scope=${scope}`), cols, isAdmin && ((r) => r.status !== "PENDING" ? [] :
      ["APPROVED", "REJECTED"].map((s) => [s, "claims.php?action=review", { id: r.id, status: s }])));
  }
});
