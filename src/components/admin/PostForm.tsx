"use client";

import { useState } from "react";

type PostFormValues = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function PostForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  defaultValues?: Partial<PostFormValues>;
  submitLabel: string;
}) {
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(defaultValues?.slug));

  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="title" className="mono-label text-muted">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-paper focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="slug" className="mono-label text-muted">
          Slug (/blog/...)
        </label>
        <input
          id="slug"
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(slugify(e.target.value));
          }}
          className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-paper focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="category" className="mono-label text-muted">
          Category
        </label>
        <input
          id="category"
          name="category"
          required
          defaultValue={defaultValues?.category ?? ""}
          placeholder="e.g. SEO, Architecture, Case Study"
          className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-paper focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="excerpt" className="mono-label text-muted">
          Excerpt (shown on blog index)
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          rows={2}
          defaultValue={defaultValues?.excerpt ?? ""}
          className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-paper focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="content" className="mono-label text-muted">
          Content (Markdown supported)
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={16}
          defaultValue={defaultValues?.content ?? ""}
          className="mt-2 w-full border border-line bg-ink px-4 py-3 font-mono text-sm text-paper focus:border-gold focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={defaultValues?.published ?? true}
          className="size-4 accent-[var(--gold)]"
        />
        <span className="mono-label text-muted">Published (visible on /blog)</span>
      </label>

      <button
        type="submit"
        className="mono-label bg-gold px-6 py-3.5 text-ink hover:bg-gold-bright transition-colors"
      >
        {submitLabel}
      </button>
    </form>
  );
}
