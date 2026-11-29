"use client";

import { useCallback, useEffect, useState } from "react";
import {
  MessageSquare,
  Mail,
  MailOpen,
  Reply,
  Archive,
  Trash2,
  X,
  RefreshCw,
  Clock,
  UserRound,
} from "lucide-react";

import { apiRequest } from "@/lib/api";

type MessageStatus = "unread" | "read" | "replied" | "archived";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: MessageStatus;
  created_at: string;
}

const FILTERS: {
  label: string;
  value: MessageStatus | "all";
}[] = [
  { label: "All Messages", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
  { label: "Replied", value: "replied" },
  { label: "Archived", value: "archived" },
];

function formatDate(date: string) {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusStyle(status: MessageStatus) {
  const styles: Record<MessageStatus, string> = {
    unread: "bg-blue-50 text-blue-700",
    read: "bg-gray-100 text-gray-600",
    replied: "bg-green-50 text-green-700",
    archived: "bg-orange-50 text-orange-700",
  };

  return styles[status];
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<MessageStatus | "all">("all");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const endpoint =
        filter === "all"
          ? "/messages/"
          : `/messages/?status=${filter}`;

      const data = await apiRequest<ContactMessage[]>(endpoint);

      setMessages(data);

      if (selectedMessage) {
        const updatedSelected = data.find(
          (item) => item.id === selectedMessage.id,
        );

        if (updatedSelected) {
          setSelectedMessage(updatedSelected);
        } else {
          setSelectedMessage(null);
        }
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load messages.",
      );
    } finally {
      setLoading(false);
    }
  }, [filter, selectedMessage?.id]);

  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  async function updateStatus(
    message: ContactMessage,
    status: MessageStatus,
  ) {
    setUpdating(true);
    setError("");
    setNotice("");

    try {
      await apiRequest<ContactMessage>(`/messages/${message.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      setSelectedMessage((current) =>
        current?.id === message.id
          ? { ...current, status }
          : current,
      );

      setNotice(`Message marked as ${status}.`);

      await loadMessages();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update message status.",
      );
    } finally {
      setUpdating(false);
    }
  }

  async function deleteMessage(message: ContactMessage) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the message from ${message.name}?`,
    );

    if (!confirmed) return;

    setUpdating(true);
    setError("");
    setNotice("");

    try {
      await apiRequest<void>(`/messages/${message.id}`, {
        method: "DELETE",
      });

      setSelectedMessage(null);
      setNotice("Message deleted successfully.");

      await loadMessages();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete message.",
      );
    } finally {
      setUpdating(false);
    }
  }

  const unreadCount = messages.filter(
    (message) => message.status === "unread",
  ).length;

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#6d5ce7]">
              <MessageSquare size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Messages
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage messages submitted through your portfolio.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadMessages()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              {filter === "all" ? "Total Messages" : "Filtered Messages"}
            </p>
            <Mail size={20} className="text-[#6d5ce7]" />
          </div>

          <p className="mt-3 text-3xl font-bold text-gray-900">
            {loading ? "—" : messages.length}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              Unread Messages
            </p>
            <MailOpen size={20} className="text-blue-600" />
          </div>

          <p className="mt-3 text-3xl font-bold text-gray-900">
            {loading ? "—" : unreadCount}
          </p>
        </div>
      </div>

      {/* Feedback */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {notice}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => {
              setSelectedMessage(null);
              setNotice("");
              setFilter(item.value);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === item.value
                ? "bg-[#6d5ce7] text-white"
                : "border border-gray-200 bg-white text-gray-500 hover:border-[#6d5ce7] hover:text-[#6d5ce7]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Message list */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {loading ? (
          <div className="space-y-4 p-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
              <MessageSquare size={28} />
            </div>

            <h2 className="mt-5 text-lg font-bold text-gray-900">
              No messages found
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {filter === "all"
                ? "Messages submitted through your portfolio will appear here."
                : `There are currently no ${filter} messages.`}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {messages.map((message) => (
              <button
                key={message.id}
                type="button"
                onClick={() => {
                  setSelectedMessage(message);
                  setNotice("");
                  setError("");
                }}
                className={`flex w-full flex-col gap-3 p-5 text-left transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between ${
                  message.status === "unread" ? "bg-purple-50/30" : ""
                }`}
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-[#6d5ce7]">
                    {message.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-gray-900">
                        {message.name}
                      </h3>

                      {message.status === "unread" && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}
                    </div>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {message.email}
                    </p>

                    <p className="mt-2 truncate text-sm font-semibold text-gray-700">
                      {message.subject || "No subject"}
                    </p>

                    <p className="mt-1 line-clamp-1 text-sm text-gray-500">
                      {message.message}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(message.status)}`}
                  >
                    {message.status}
                  </span>

                  <span className="text-xs text-gray-400">
                    {formatDate(message.created_at)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Message details */}
      {selectedMessage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Message Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Received {formatDate(selectedMessage.created_at)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close message details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-[#6d5ce7]">
                  <UserRound size={22} />
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-gray-900">
                    {selectedMessage.name}
                  </p>

                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="break-all text-sm text-[#6d5ce7] hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Subject
                </p>
                <p className="mt-2 font-semibold text-gray-900">
                  {selectedMessage.subject || "No subject"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Message
                </p>

                <div className="mt-3 whitespace-pre-wrap rounded-xl bg-gray-50 p-5 text-sm leading-7 text-gray-700">
                  {selectedMessage.message}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Current Status
                </p>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(selectedMessage.status)}`}
                >
                  {selectedMessage.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                {selectedMessage.status !== "read" && (
                  <button
                    type="button"
                    disabled={updating}
                    onClick={() =>
                      void updateStatus(selectedMessage, "read")
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <MailOpen size={16} />
                    Mark as Read
                  </button>
                )}

                {selectedMessage.status !== "replied" && (
                  <button
                    type="button"
                    disabled={updating}
                    onClick={() =>
                      void updateStatus(selectedMessage, "replied")
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                  >
                    <Reply size={16} />
                    Mark as Replied
                  </button>
                )}

                {selectedMessage.status !== "archived" && (
                  <button
                    type="button"
                    disabled={updating}
                    onClick={() =>
                      void updateStatus(selectedMessage, "archived")
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-100 disabled:opacity-50"
                  >
                    <Archive size={16} />
                    Archive
                  </button>
                )}

                <a
                  href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                    selectedMessage.subject
                      ? `Re: ${selectedMessage.subject}`
                      : "Re: Your message",
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6d5ce7] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5b4bd1]"
                >
                  <Reply size={16} />
                  Reply by Email
                </a>

                <button
                  type="button"
                  disabled={updating}
                  onClick={() => void deleteMessage(selectedMessage)}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>

              {updating && (
                <p className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock size={14} />
                  Updating message...
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
