"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Copy, LogOut, Plus, Trash2 } from "lucide-react";

type ContentType = "service" | "case-study" | "testimonial" | "pricing";
type Entry = {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  summary: string;
  details: string;
  category: string;
  client: string;
  role: string;
  quote: string;
  deliverables: string;
  imageUrl: string;
  price: string;
  status: "draft" | "ready";
  updatedAt: string;
};

const storageKey = "nyx-content-studio-v1";
const types: { key: ContentType; label: string; singular: string }[] = [
  { key: "service", label: "Services", singular: "service" },
  { key: "case-study", label: "Case studies", singular: "case study" },
  { key: "testimonial", label: "Testimonials", singular: "testimonial" },
  { key: "pricing", label: "Pricing", singular: "pricing option" },
];

const createEntry = (type: ContentType): Entry => ({
  id: crypto.randomUUID(), type, title: "", slug: "", summary: "", details: "", category: "", client: "", role: "", quote: "", deliverables: "", imageUrl: "", price: "", status: "draft", updatedAt: new Date().toISOString(),
});

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<Entry>;
  return typeof record.id === "string" && ["service", "case-study", "testimonial", "pricing"].includes(String(record.type)) && typeof record.title === "string" && typeof record.status === "string";
}

export function AdminStudio() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeType, setActiveType] = useState<ContentType>("service");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(isEntry)) setEntries(parsed);
      }
    } catch {
      setMessage("Saved content could not be read. Import a backup to restore it.");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
      window.dispatchEvent(new CustomEvent("nyx-content-updated", { detail: entries }));
    } catch {
      setMessage("This browser could not save the changes. Export a backup to keep your work.");
    }
  }, [entries, ready]);

  const visibleEntries = useMemo(() => entries.filter((entry) => entry.type === activeType).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [entries, activeType]);
  const selected = entries.find((entry) => entry.id === selectedId && entry.type === activeType) ?? null;

  function notify(text: string) {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3500);
  }

  function addEntry() {
    const entry = createEntry(activeType);
    setEntries((current) => [entry, ...current]);
    setSelectedId(entry.id);
  }

  function updateEntry<K extends keyof Entry>(key: K, value: Entry[K]) {
    if (!selected) return;
    setEntries((current) => current.map((entry) => entry.id === selected.id ? { ...entry, [key]: value, updatedAt: new Date().toISOString() } : entry));
  }

  function removeEntry() {
    if (!selected) return;
    if (!window.confirm(`Remove “${selected.title || "this item"}” from the saved local content?`)) return;
    setEntries((current) => current.filter((entry) => entry.id !== selected.id));
    setSelectedId(null);
  }

  function duplicateEntry() {
    if (!selected) return;
    const copy = { ...selected, id: crypto.randomUUID(), title: `${selected.title} (copy)`, slug: selected.slug ? `${selected.slug}-copy` : "", status: "draft" as const, updatedAt: new Date().toISOString() };
    setEntries((current) => [copy, ...current]);
    setSelectedId(copy.id);
  }

  function exportContent() {
    const blob = new Blob([JSON.stringify({ format: "nyx-content-studio", version: 1, exportedAt: new Date().toISOString(), entries }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "nyx-content-backup.json";
    anchor.click();
    URL.revokeObjectURL(url);
    notify("Content backup downloaded.");
  }

  async function importContent(file: File | undefined) {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const imported = Array.isArray(parsed) ? parsed : parsed && typeof parsed === "object" && "entries" in parsed ? (parsed as { entries: unknown }).entries : null;
      if (!Array.isArray(imported) || !imported.every(isEntry)) throw new Error("Invalid content file");
      if (!window.confirm(`Replace this browser’s local content with ${imported.length} imported items?`)) return;
      setEntries(imported);
      setSelectedId(null);
      notify("Content backup restored in this browser.");
    } catch {
      notify("That file is not a valid NYX content backup.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function signOut() {
    setSigningOut(true);
    try {
      const response = await fetch("/api/admin/logout/", { method: "POST", cache: "no-store" });
      if (!response.ok) throw new Error("Sign out did not complete.");
      window.location.replace("/admin/");
    } catch {
      setSigningOut(false);
      notify("Sign out could not reach the server. Please try again.");
    }
  }

  function switchType(type: ContentType) {
    setActiveType(type);
    setSelectedId(null);
  }

  return <section className="admin-page"><div className="admin-wrap">
    <header className="admin-header"><div><span className="eyebrow">NYX / CONTENT STUDIO</span><h1>Make the next<br /><span className="serif">good thing.</span></h1><p>Draft services, case studies, testimonials and pricing in one tidy workspace. Changes save in this browser and can be backed up as JSON.</p></div>
      <div className="admin-tools"><button className="admin-button" onClick={() => fileInput.current?.click()}><ArrowUpFromLine size={14} /> Restore backup</button><button className="admin-button" onClick={exportContent}><ArrowDownToLine size={14} /> Download backup</button><button className="admin-button admin-logout" onClick={() => void signOut()} disabled={signingOut}><LogOut size={14} /> {signingOut ? "Signing out…" : "Sign out"}</button><input ref={fileInput} hidden type="file" accept="application/json,.json" onChange={(event) => void importContent(event.target.files?.[0])} /></div>
    </header>

    <aside className="admin-notice"><span aria-hidden="true">i</span><div><strong>Saved on this device only.</strong> This free editor stores content in this browser and can export a JSON backup. It does not publish changes to the live site or sync between devices. Keep a backup before clearing browser data.</div></aside>

    <div className="admin-tabs" role="tablist" aria-label="Content types">{types.map((type) => <button key={type.key} className="admin-tab" role="tab" aria-selected={activeType === type.key} onClick={() => switchType(type.key)}>{type.label}<span className="admin-count">{entries.filter((entry) => entry.type === type.key).length}</span></button>)}</div>

    <div className="admin-workspace">
      <section className="admin-list" aria-label={`${activeType} list`}><div className="admin-list-head"><strong>{types.find((type) => type.key === activeType)?.label}</strong><button className="admin-button admin-button-primary" onClick={addEntry}><Plus size={14} /> Add {types.find((type) => type.key === activeType)?.singular}</button></div>
        {visibleEntries.length ? <div className="admin-record-list">{visibleEntries.map((entry) => <button className="admin-record" key={entry.id} aria-current={selected?.id === entry.id} onClick={() => setSelectedId(entry.id)}><strong>{entry.title || "Untitled item"}</strong><small>{entry.slug ? `/${entry.slug}` : "Add a URL slug"}</small><span className={`admin-status ${entry.status === "ready" ? "admin-status-live" : ""}`}>{entry.status === "ready" ? "Ready" : "Draft"}</span></button>)}</div> : <div className="admin-empty">Nothing here yet.<br />Add your first {types.find((type) => type.key === activeType)?.singular} to get started.</div>}
      </section>

      <section className="admin-editor" aria-label="Content editor">{selected ? <><div className="admin-editor-head"><div><strong>{selected.title || "New content"}</strong><br /><span>Edits save automatically on this device</span></div><span className={`admin-status ${selected.status === "ready" ? "admin-status-live" : ""}`}>{selected.status === "ready" ? "Ready" : "Draft"}</span></div>
        <div className="admin-editor-body">
          <Field label="Title" value={selected.title} onChange={(value) => updateEntry("title", value)} placeholder="A clear, specific title" wide />
          <Field label="URL slug" value={selected.slug} onChange={(value) => updateEntry("slug", value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""))} placeholder="your-project-name" />
          {(activeType === "service" || activeType === "pricing") && <Field label={activeType === "service" ? "Starting price / range (optional)" : "Price / range"} value={selected.price ?? ""} onChange={(value) => updateEntry("price", value)} placeholder="e.g. Custom quote or from ₹…" />}
          {(activeType === "service" || activeType === "case-study") && <Field label="Image URL (optional)" value={selected.imageUrl ?? ""} onChange={(value) => updateEntry("imageUrl", value)} placeholder="https://…" />}
          {selected.imageUrl && (activeType === "service" || activeType === "case-study") && <div className="admin-image-preview admin-field-wide" style={{ backgroundImage: `url(${JSON.stringify(selected.imageUrl)})` }} role="img" aria-label={`Preview image for ${selected.title || "content"}`} />}
          {activeType === "case-study" && <Field label="Client or brand" value={selected.client} onChange={(value) => updateEntry("client", value)} placeholder="Client name" />}
          {activeType === "testimonial" && <Field label="Name" value={selected.client} onChange={(value) => updateEntry("client", value)} placeholder="Client name" />}
          {activeType === "testimonial" && <Field label="Role or company" value={selected.role} onChange={(value) => updateEntry("role", value)} placeholder="Founder, Example Co." />}
          {activeType !== "testimonial" && <Field label={activeType === "service" ? "Service area" : activeType === "case-study" ? "Industry" : "Category"} value={selected.category} onChange={(value) => updateEntry("category", value)} placeholder="Video, web, hospitality…" />}
          {activeType !== "testimonial" && <Field label="Short summary" value={selected.summary} onChange={(value) => updateEntry("summary", value)} placeholder="What should a reader understand first?" wide />}
          {activeType === "testimonial" ? <Field label="Client quote (use approved wording)" value={selected.quote} onChange={(value) => updateEntry("quote", value)} placeholder="Paste an approved testimonial…" multiline wide /> : <Field label={activeType === "service" ? "What’s included" : activeType === "pricing" ? "Scope and inclusions" : "Project details"} value={selected.details} onChange={(value) => updateEntry("details", value)} placeholder={activeType === "pricing" ? "Describe what is included at this price." : activeType === "service" ? "Describe the work and how it helps." : "The brief, approach, process and outcome…"} multiline wide />}
          {activeType === "case-study" && <Field label="Deliverables" value={selected.deliverables} onChange={(value) => updateEntry("deliverables", value)} placeholder="Brand film, landing page, SEO review…" multiline wide />}
          <label className="admin-check admin-field-wide"><input type="checkbox" checked={selected.status === "ready"} onChange={(event) => updateEntry("status", event.target.checked ? "ready" : "draft")} /> Mark this content ready for review</label>
        </div>
        <div className="admin-editor-foot"><span>Last edited {new Date(selected.updatedAt).toLocaleString()}</span><div className="admin-editor-actions"><button className="admin-action" onClick={duplicateEntry}><Copy size={13} /> Duplicate</button><button className="admin-action admin-action-danger" onClick={removeEntry}><Trash2 size={13} /> Remove</button></div></div>
      </> : <div className="admin-empty">{visibleEntries.length ? "Choose an item to edit, or add something new." : "Create an item to open the editor."}<br /><br /><span>Services, case studies, testimonials and pricing drafts are organized here.</span></div>}</section>
    </div>
    {message && <div className="admin-toast" role="status">{message}</div>}
  </div></section>;
}

function Field({ label, value, onChange, placeholder, multiline = false, wide = false }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; multiline?: boolean; wide?: boolean }) {
  const id = useId();
  return <div className={`admin-field ${wide ? "admin-field-wide" : ""}`}><label htmlFor={id}>{label}</label>{multiline ? <textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /> : <input id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />}</div>;
}
