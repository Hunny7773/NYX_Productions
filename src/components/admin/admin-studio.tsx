"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Copy, LogOut, Plus, Trash2 } from "lucide-react";

type ContentType = "service" | "case-study" | "portfolio" | "video" | "testimonial" | "pricing";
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
  projectUrl: string;
  videoUrl: string;
  videoFormat: "short" | "long" | "";
  tag: string;
  price: string;
  status: "draft" | "ready";
  updatedAt: string;
};

const storageKey = "nyx-content-studio-v1";
const types: { key: ContentType; label: string; singular: string }[] = [
  { key: "service", label: "Services", singular: "service" },
  { key: "case-study", label: "Case studies", singular: "case study" },
  { key: "portfolio", label: "Portfolio", singular: "portfolio project" },
  { key: "video", label: "Videos", singular: "video" },
  { key: "testimonial", label: "Testimonials", singular: "testimonial" },
  { key: "pricing", label: "Pricing", singular: "pricing option" },
];

const createEntry = (type: ContentType): Entry => ({
  id: crypto.randomUUID(), type, title: "", slug: "", summary: "", details: "", category: "", client: "", role: "", quote: "", deliverables: "", imageUrl: "", projectUrl: "", videoUrl: "", videoFormat: "short", tag: "Reel", price: "", status: "draft", updatedAt: new Date().toISOString(),
});

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<Entry>;
  return typeof record.id === "string" && ["service", "case-study", "portfolio", "video", "testimonial", "pricing"].includes(String(record.type)) && typeof record.title === "string" && typeof record.status === "string";
}

export function AdminStudio() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeType, setActiveType] = useState<ContentType>("service");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const [portfolioStorage, setPortfolioStorage] = useState<"checking" | "connected" | "missing">("checking");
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
    let cancelled = false;
    async function loadPublishedVideos() {
      try {
        const response = await fetch("/api/admin/videos/", { cache: "no-store" });
        if (!response.ok) {
          if (response.status === 503 && !cancelled) setPortfolioStorage("missing");
          return;
        }
        const result = await response.json() as { videos?: { id: string; title: string; videoUrl: string; thumbnailUrl: string; format: "short" | "long"; tag: string; description: string }[] };
        if (cancelled) return;
        const published = (result.videos ?? []).map((video): Entry => ({
          id: `published-video-${video.id}`, type: "video", title: video.title, slug: video.id, summary: video.description, details: "", category: "", client: "", role: "", quote: "", deliverables: "", imageUrl: video.thumbnailUrl, projectUrl: "", videoUrl: video.videoUrl, videoFormat: video.format, tag: video.tag, price: "", status: "ready", updatedAt: new Date().toISOString(),
        }));
        setEntries((current) => {
          const publishedIds = new Set(published.map((entry) => entry.slug));
          const localDrafts = current.filter((entry) => entry.type === "video" && !publishedIds.has(entry.slug));
          return [...published, ...localDrafts, ...current.filter((entry) => entry.type !== "video")];
        });
        setPortfolioStorage("connected");
      } catch {
        if (!cancelled) setPortfolioStorage("missing");
      }
    }
    void loadPublishedVideos();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadPublishedPortfolio() {
      try {
        const response = await fetch("/api/admin/portfolio/", { cache: "no-store" });
        if (!response.ok) {
          if (response.status === 503 && !cancelled) setPortfolioStorage("missing");
          return;
        }
        const result = await response.json() as { projects?: { slug: string; name: string; category: string; description: string; externalUrl: string; imageUrl?: string }[] };
        if (cancelled) return;
        const published = (result.projects ?? []).map((project): Entry => ({
          id: `published-${project.slug}`, type: "portfolio", title: project.name, slug: project.slug, summary: project.description, details: "", category: project.category, client: "", role: "", quote: "", deliverables: "", imageUrl: project.imageUrl ?? "", projectUrl: project.externalUrl, videoUrl: "", videoFormat: "", tag: "", price: "", status: "ready", updatedAt: new Date().toISOString(),
        }));
        setEntries((current) => {
          const publishedSlugs = new Set(published.map((entry) => entry.slug));
          const localDrafts = current.filter((entry) => entry.type === "portfolio" && !publishedSlugs.has(entry.slug));
          return [...published, ...localDrafts, ...current.filter((entry) => entry.type !== "portfolio")];
        });
        setPortfolioStorage("connected");
      } catch {
        if (!cancelled) setPortfolioStorage("missing");
      }
    }
    void loadPublishedPortfolio();
    return () => { cancelled = true; };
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

  async function removeEntry() {
    if (!selected) return;
    if (!window.confirm(`Remove â€œ${selected.title || "this item"}â€ from the saved local content?`)) return;
    if ((selected.type === "portfolio" || selected.type === "video") && selected.status === "ready") {
      try {
        const response = selected.type === "portfolio"
          ? await fetch("/api/admin/portfolio/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug: selected.slug }), cache: "no-store" })
          : await fetch("/api/admin/videos/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: selected.slug }), cache: "no-store" });
        if (!response.ok) throw new Error("The published project could not be removed.");
      } catch {
        notify("The published project could not be removed. Try again.");
        return;
      }
    }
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
      if (!window.confirm(`Replace this browserâ€™s local content with ${imported.length} imported items?`)) return;
      setEntries(imported);
      setSelectedId(null);
      notify("Content backup restored in this browser.");
    } catch {
      notify("That file is not a valid NYX content backup.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function savePortfolioProject() {
    if (!selected || selected.type !== "portfolio") return;
    const projectUrl = selected.projectUrl.trim();
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(projectUrl);
      if (parsedUrl.protocol !== "https:") throw new Error("Use an HTTPS project URL.");
    } catch {
      notify("Add a valid HTTPS project URL before publishing.");
      return;
    }

    const autoTitle = parsedUrl.hostname.replace(/^www\./, "").split(".")[0].replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    const title = selected.title.trim() || autoTitle;
    const slug = selected.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const response = selected.status === "ready"
      ? await fetch("/api/admin/portfolio/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: title, slug, category: selected.category, description: selected.summary, externalUrl: projectUrl, imageUrl: selected.imageUrl }), cache: "no-store" })
      : await fetch("/api/admin/portfolio/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }), cache: "no-store" });

    if (!response.ok) {
      const result = await response.json() as { message?: string };
      notify(result.message || "Portfolio changes could not be saved.");
      return;
    }
    setEntries((current) => current.map((entry) => entry.id === selected.id ? { ...entry, title, slug, updatedAt: new Date().toISOString() } : entry));
    notify(selected.status === "ready" ? "Project published to the public portfolio." : "Project removed from the public portfolio.");
  }

  async function saveVideoProject() {
    if (!selected || selected.type !== "video") return;
    const videoUrl = selected.videoUrl.trim();
    try {
      const parsedUrl = new URL(videoUrl);
      if (parsedUrl.protocol !== "https:") throw new Error("Use an HTTPS video link.");
    } catch {
      notify("Add a valid HTTPS video link before publishing.");
      return;
    }
    if (!selected.title.trim() || !selected.videoFormat || !selected.tag) {
      notify("Add a title, choose a video length and select a tag.");
      return;
    }
    const id = selected.slug || selected.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const response = selected.status === "ready"
      ? await fetch("/api/admin/videos/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, title: selected.title, videoUrl, thumbnailUrl: selected.imageUrl, format: selected.videoFormat, tag: selected.tag, description: selected.summary }), cache: "no-store" })
      : await fetch("/api/admin/videos/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }), cache: "no-store" });
    if (!response.ok) {
      const result = await response.json() as { message?: string };
      notify(result.message || "Video changes could not be saved.");
      return;
    }
    setEntries((current) => current.map((entry) => entry.id === selected.id ? { ...entry, slug: id, updatedAt: new Date().toISOString() } : entry));
    notify(selected.status === "ready" ? "Video published to the video page." : "Video removed from the video page.");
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
    <header className="admin-header"><div><span className="eyebrow">NYX / CONTENT STUDIO</span><h1>Make the next<br /><span className="serif">good thing.</span></h1><p>Shape portfolio entries, video edits and studio content in one private workspace. Add a link, choose its details and publish when it is ready.</p></div>
      <div className="admin-tools"><button className="admin-button" onClick={() => fileInput.current?.click()}><ArrowUpFromLine size={14} /> Restore backup</button><button className="admin-button" onClick={exportContent}><ArrowDownToLine size={14} /> Download backup</button><button className="admin-button admin-logout" onClick={() => void signOut()} disabled={signingOut}><LogOut size={14} /> {signingOut ? "Signing outâ€¦" : "Sign out"}</button><input ref={fileInput} hidden type="file" accept="application/json,.json" onChange={(event) => void importContent(event.target.files?.[0])} /></div>
    </header>

    <aside className={`admin-notice ${portfolioStorage === "connected" ? "admin-notice-connected" : ""}`}><span aria-hidden="true">{portfolioStorage === "connected" ? "âœ“" : "i"}</span><div><strong>{portfolioStorage === "connected" ? "Shared publishing is connected." : portfolioStorage === "checking" ? "Checking shared storageâ€¦" : "Shared storage is not connected yet."}</strong> {portfolioStorage === "connected" ? "Published portfolio projects and videos are shared with the public site. Other content and drafts stay in this browser." : "You can prepare drafts here. To publish projects and videos for every visitor, connect a public Vercel Blob store and its server token."}</div></aside>

    <div className="admin-tabs" role="tablist" aria-label="Content types">{types.map((type) => <button key={type.key} className="admin-tab" role="tab" aria-selected={activeType === type.key} onClick={() => switchType(type.key)}>{type.label}<span className="admin-count">{entries.filter((entry) => entry.type === type.key).length}</span></button>)}</div>

    <div className="admin-workspace">
      <section className="admin-list" aria-label={`${activeType} list`}><div className="admin-list-head"><strong>{types.find((type) => type.key === activeType)?.label}</strong><button className="admin-button admin-button-primary" onClick={addEntry}><Plus size={14} /> Add {types.find((type) => type.key === activeType)?.singular}</button></div>
        {visibleEntries.length ? <div className="admin-record-list">{visibleEntries.map((entry) => <button className="admin-record" key={entry.id} aria-current={selected?.id === entry.id} onClick={() => setSelectedId(entry.id)}><strong>{entry.title || "Untitled item"}</strong><small>{entry.slug ? `/${entry.slug}` : "Add a URL slug"}</small><span className={`admin-status ${entry.status === "ready" ? "admin-status-live" : ""}`}>{entry.status === "ready" ? "Ready" : "Draft"}</span></button>)}</div> : <div className="admin-empty">Nothing here yet.<br />Add your first {types.find((type) => type.key === activeType)?.singular} to get started.</div>}
      </section>

      <section className="admin-editor" aria-label="Content editor">{selected ? <><div className="admin-editor-head"><div><strong>{selected.title || "New content"}</strong><br /><span>{activeType === "portfolio" || activeType === "video" ? "Draft edits save here until you publish." : "Edits save automatically on this device."}</span></div><span className={`admin-status ${selected.status === "ready" ? "admin-status-live" : ""}`}>{selected.status === "ready" ? activeType === "portfolio" || activeType === "video" ? "Published" : "Ready" : "Draft"}</span></div>
        <div className="admin-editor-body">
          <Field label="Title" value={selected.title} onChange={(value) => updateEntry("title", value)} placeholder="A clear, specific title" wide />
          {activeType !== "video" && <Field label="URL slug" value={selected.slug} onChange={(value) => updateEntry("slug", value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""))} placeholder="your-project-name" />}
          {(activeType === "service" || activeType === "pricing") && <Field label={activeType === "service" ? "Starting price / range (optional)" : "Price / range"} value={selected.price ?? ""} onChange={(value) => updateEntry("price", value)} placeholder="e.g. Custom quote or from â‚¹â€¦" />}
          {activeType === "portfolio" && <Field label="Project URL (required)" value={selected.projectUrl ?? ""} onChange={(value) => updateEntry("projectUrl", value)} placeholder="https://your-project.com" wide />}
          {activeType === "video" && <><Field label="Video link (Google Drive share link or direct HTTPS video)" value={selected.videoUrl ?? ""} onChange={(value) => updateEntry("videoUrl", value)} placeholder="https://drive.google.com/file/d/.../view" wide /><p className="admin-hint admin-field-wide">For Drive, set access to “Anyone with the link” as Viewer. Add a thumbnail URL below for a custom cover.</p></>}
          {(activeType === "video" || activeType === "service" || activeType === "case-study" || activeType === "portfolio") && <Field label={activeType === "video" ? "Thumbnail image URL (optional, recommended)" : "Cover image URL (optional)"} value={selected.imageUrl ?? ""} onChange={(value) => updateEntry("imageUrl", value)} placeholder="https://your-project.com/image.jpg" wide />}
          {selected.imageUrl && (activeType === "video" || activeType === "service" || activeType === "case-study" || activeType === "portfolio") && <div className="admin-image-preview admin-field-wide" style={{ backgroundImage: `url(${JSON.stringify(selected.imageUrl)})` }} role="img" aria-label={`Preview image for ${selected.title || "content"}`} />}
          {activeType === "video" && <div className="admin-field"><label htmlFor="video-format">Video length</label><select id="video-format" value={selected.videoFormat || "short"} onChange={(event) => updateEntry("videoFormat", event.target.value as "short" | "long")}><option value="short">Short edit / reel</option><option value="long">Long-form video</option></select></div>}
          {activeType === "video" && <div className="admin-field"><label htmlFor="video-tag">Tag</label><select id="video-tag" value={selected.tag || "Reel"} onChange={(event) => updateEntry("tag", event.target.value)}>{["Reel", "Product film", "Brand film", "YouTube", "Podcast", "Campaign", "Behind the scenes", "Other"].map((tag) => <option key={tag}>{tag}</option>)}</select></div>}
          {activeType === "case-study" && <Field label="Client or brand" value={selected.client} onChange={(value) => updateEntry("client", value)} placeholder="Client name" />}
          {activeType === "testimonial" && <Field label="Name" value={selected.client} onChange={(value) => updateEntry("client", value)} placeholder="Client name" />}
          {activeType === "testimonial" && <Field label="Role or company" value={selected.role} onChange={(value) => updateEntry("role", value)} placeholder="Founder, Example Co." />}
          {activeType === "portfolio" ? <div className="admin-field"><label htmlFor="portfolio-category">Category</label><select id="portfolio-category" value={selected.category} onChange={(event) => updateEntry("category", event.target.value)}><option value="">Choose a category</option><option>Video Editing</option><option>Web Development</option><option>Marketing &amp; SEO</option><option>Other</option></select></div> : activeType !== "testimonial" && activeType !== "video" && <Field label={activeType === "service" ? "Service area" : activeType === "case-study" ? "Industry" : "Category"} value={selected.category} onChange={(value) => updateEntry("category", value)} placeholder="Video, web, hospitality" />}
          {activeType === "testimonial" ? <Field label="Client quote (use approved wording)" value={selected.quote} onChange={(value) => updateEntry("quote", value)} placeholder="Paste an approved testimonialâ€¦" multiline wide /> : <Field label={activeType === "service" ? "Whatâ€™s included" : activeType === "pricing" ? "Scope and inclusions" : "Project details"} value={selected.details} onChange={(value) => updateEntry("details", value)} placeholder={activeType === "pricing" ? "Describe what is included at this price." : activeType === "service" ? "Describe the work and how it helps." : "The brief, approach, process and outcomeâ€¦"} multiline wide />}
          {activeType === "case-study" && <Field label="Deliverables" value={selected.deliverables} onChange={(value) => updateEntry("deliverables", value)} placeholder="Brand film, landing page, SEO reviewâ€¦" multiline wide />}
          <label className="admin-check admin-field-wide"><input type="checkbox" checked={selected.status === "ready"} onChange={(event) => updateEntry("status", event.target.checked ? "ready" : "draft")} /> {activeType === "portfolio" ? "Show this project on the public portfolio" : activeType === "video" ? "Show this edit on the video page" : "Mark this content ready for review"}</label>
        </div>
        <div className="admin-editor-foot"><span>Last edited {new Date(selected.updatedAt).toLocaleString()}</span><div className="admin-editor-actions">{activeType === "portfolio" && <button className="admin-button admin-button-primary" onClick={() => void savePortfolioProject()} disabled={portfolioStorage !== "connected"}>{selected.status === "ready" ? "Publish / update" : "Remove from site"}</button>}{activeType === "video" && <button className="admin-button admin-button-primary" onClick={() => void saveVideoProject()} disabled={portfolioStorage !== "connected"}>{selected.status === "ready" ? "Publish / update" : "Remove from site"}</button>}<button className="admin-action" onClick={duplicateEntry}><Copy size={13} /> Duplicate</button><button className="admin-action admin-action-danger" onClick={removeEntry}><Trash2 size={13} /> Remove</button></div></div>
      </> : <div className="admin-empty">{visibleEntries.length ? "Choose an item to edit, or add something new." : "Create an item to open the editor."}<br /><br /><span>Services, case studies, testimonials and pricing drafts are organized here.</span></div>}</section>
    </div>
    {message && <div className="admin-toast" role="status">{message}</div>}
  </div></section>;
}

function Field({ label, value, onChange, placeholder, multiline = false, wide = false }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; multiline?: boolean; wide?: boolean }) {
  const id = useId();
  return <div className={`admin-field ${wide ? "admin-field-wide" : ""}`}><label htmlFor={id}>{label}</label>{multiline ? <textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /> : <input id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />}</div>;
}
