"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Clock3,
  Milestone,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

import { apiRequest } from "@/lib/api";

type JourneyEntry = {
  id: string;
  period: string;
  title: string;
  description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
};

type JourneyForm = {
  period: string;
  title: string;
  description: string;
  display_order: number;
};

const INITIAL_FORM: JourneyForm = {
  period: "",
  title: "",
  description: "",
  display_order: 0,
};

export default function JourneyPage() {
  const [entries, setEntries] = useState<JourneyEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] =
    useState<JourneyEntry | null>(null);

  const [form, setForm] = useState<JourneyForm>(INITIAL_FORM);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Retrieves Journey entries from the FastAPI backend.
  const loadEntries = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest<JourneyEntry[]>("/journey/");
      setEntries(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load journey entries.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Loads Journey entries when the page opens.
  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  // Opens an empty form for creating a Journey entry.
  function openCreateForm() {
    setEditingEntry(null);
    setForm({
      ...INITIAL_FORM,
      display_order: entries.length,
    });
    setError("");
    setNotice("");
    setFormOpen(true);
  }

  // Opens the form with the selected entry's existing values.
  function openEditForm(entry: JourneyEntry) {
    setEditingEntry(entry);

    setForm({
      period: entry.period,
      title: entry.title,
      description: entry.description,
      display_order: entry.display_order,
    });

    setError("");
    setNotice("");
    setFormOpen(true);
  }

  // Creates or updates a Journey entry through the backend.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setNotice("");

    const payload = {
      period: form.period.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      display_order: Number(form.display_order) || 0,
    };

    try {
      if (editingEntry) {
        await apiRequest(`/journey/${editingEntry.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });

        setNotice("Journey entry updated successfully.");
      } else {
        await apiRequest("/journey/", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        setNotice("Journey entry created successfully.");
      }

      setFormOpen(false);
      setEditingEntry(null);
      setForm(INITIAL_FORM);

      await loadEntries();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the journey entry.",
      );
    } finally {
      setSaving(false);
    }
  }

  // Deletes a selected Journey entry after confirmation.
  async function handleDelete(entry: JourneyEntry) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${entry.title}"?`,
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await apiRequest(`/journey/${entry.id}`, {
        method: "DELETE",
      });

      setNotice("Journey entry deleted successfully.");
      await loadEntries();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete the journey entry.",
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Page heading and Add Journey button */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#6d5ce7]">
            Portfolio Management
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Journey
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage the milestones and experiences displayed on your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6d5ce7] to-[#3978e8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <Plus size={19} />
          Add Milestone
        </button>
      </section>

      {/* API errors and success messages */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {notice}
        </div>
      )}

      {/* Journey summary */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-[#6d5ce7]">
            <Milestone size={21} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Milestones</p>
            <p className="text-xl font-bold text-gray-900">
              {loading ? "..." : entries.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Clock3 size={21} />
          </div>

          <div>
            <p className="text-sm text-gray-500">Latest Display Order</p>
            <p className="text-xl font-bold text-gray-900">
              {loading || entries.length === 0
                ? loading
                  ? "..."
                  : "—"
                : Math.max(...entries.map((entry) => entry.display_order))}
            </p>
          </div>
        </div>
      </section>

      {/* Loading state */}
      {loading ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-sm">
          <p className="text-sm text-gray-500">Loading journey entries...</p>
        </div>
      ) : entries.length === 0 ? (
        /* Empty state */
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-[#6d5ce7]">
            <Sparkles size={26} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-gray-900">
            No journey milestones yet
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Start building your portfolio timeline by adding your first milestone.
          </p>

          <button
            type="button"
            onClick={openCreateForm}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#6d5ce7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5b4bd1]"
          >
            <Plus size={18} />
            Add Your First Milestone
          </button>
        </div>
      ) : (
        /* Journey entries */
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Journey Milestones
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Entries are displayed according to their display order.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start"
              >
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-[#6d5ce7]">
                    <Milestone size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-[#6d5ce7]">
                        {entry.period}
                      </span>

                      <span className="text-xs text-gray-400">
                        Order: {entry.display_order}
                      </span>
                    </div>

                    <h3 className="mt-2 font-semibold text-gray-900">
                      {entry.title}
                    </h3>

                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-500">
                      {entry.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 sm:shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditForm(entry)}
                    aria-label={`Edit ${entry.title}`}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-purple-50 hover:text-[#6d5ce7]"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleDelete(entry)}
                    aria-label={`Delete ${entry.title}`}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Add and Edit Journey modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-form-title"
            className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl sm:p-8"
          >
            {/* Modal heading */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2
                  id="journey-form-title"
                  className="text-xl font-bold text-gray-900"
                >
                  {editingEntry ? "Edit Milestone" : "Add New Milestone"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter the details of your journey milestone.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFormOpen(false)}
                disabled={saving}
                aria-label="Close journey form"
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Period */}
              <div>
                <label
                  htmlFor="journey-period"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Period *
                </label>

                <input
                  id="journey-period"
                  type="text"
                  required
                  maxLength={100}
                  value={form.period}
                  onChange={(event) =>
                    setForm({ ...form, period: event.target.value })
                  }
                  placeholder="e.g. Present, 2025, Current Focus"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6d5ce7] focus:ring-2 focus:ring-[#6d5ce7]/10"
                />
              </div>

              {/* Title */}
              <div>
                <label
                  htmlFor="journey-title"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Title *
                </label>

                <input
                  id="journey-title"
                  type="text"
                  required
                  maxLength={200}
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. BS Information Technology"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6d5ce7] focus:ring-2 focus:ring-[#6d5ce7]/10"
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="journey-description"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Description *
                </label>

                <textarea
                  id="journey-description"
                  required
                  maxLength={2000}
                  rows={5}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe this milestone or experience..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6d5ce7] focus:ring-2 focus:ring-[#6d5ce7]/10"
                />

                <p className="mt-1 text-xs text-gray-400">
                  Maximum 2,000 characters.
                </p>
              </div>

              {/* Display order */}
              <div>
                <label
                  htmlFor="journey-order"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Display Order
                </label>

                <input
                  id="journey-order"
                  type="number"
                  min="0"
                  value={form.display_order}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      display_order: Number(event.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6d5ce7] focus:ring-2 focus:ring-[#6d5ce7]/10"
                />

                <p className="mt-1 text-xs text-gray-400">
                  Lower numbers appear first.
                </p>
              </div>

              {/* Form errors */}
              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Form actions */}
              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6d5ce7] to-[#3978e8] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} />

                  {saving
                    ? "Saving..."
                    : editingEntry
                      ? "Save Changes"
                      : "Create Milestone"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
