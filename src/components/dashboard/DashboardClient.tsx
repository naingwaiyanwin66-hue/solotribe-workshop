"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Inbox,
  Loader2,
  LogOut,
  Search,
} from "lucide-react";
import {
  businessConfig,
  LEAD_STATUSES,
  LEAD_STATUS_LABELS,
  type LeadStatus,
} from "@/config/business";
import { updateLeadStatusAction } from "@/app/dashboard/actions";
import type { DashboardSummary, LeadRecord } from "@/types/lead";

interface DashboardClientProps {
  leads: LeadRecord[];
  summary: DashboardSummary;
  logoutAction: () => Promise<void>;
}

const FILTER_OPTIONS: Array<{ value: "all" | LeadStatus; label: string }> = [
  { value: "all", label: "All statuses" },
  ...LEAD_STATUSES.map((status) => ({
    value: status,
    label: LEAD_STATUS_LABELS[status],
  })),
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function statusBadgeClass(status: LeadStatus) {
  switch (status) {
    case "new":
      return "bg-blue-100 text-blue-800";
    case "contacted":
      return "bg-amber-100 text-amber-800";
    case "qualified":
      return "bg-green-100 text-green-800";
    case "closed":
      return "bg-slate-200 text-slate-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export function DashboardClient({
  leads,
  summary,
  logoutAction,
}: DashboardClientProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [feedback, setFeedback] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [updatingLeadId, setUpdatingLeadId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredLeads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesStatus =
        statusFilter === "all" ? true : lead.status === statusFilter;

      if (!query) {
        return matchesStatus;
      }

      const searchable = [lead.fullName, lead.email, lead.company]
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchable.includes(query);
    });
  }, [leads, searchQuery, statusFilter]);

  const handleStatusChange = (leadId: string, status: LeadStatus) => {
    setUpdatingLeadId(leadId);
    setErrorMessage("");
    setFeedback("");

    startTransition(async () => {
      const result = await updateLeadStatusAction(leadId, status);
      setUpdatingLeadId(null);

      if (result.error) {
        setErrorMessage(result.error);
        return;
      }

      setFeedback("Lead status updated.");
      router.refresh();
    });
  };

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-sm font-medium text-blue-700">
              {businessConfig.name}
            </p>
            <h1 className="text-2xl font-bold text-slate-900">Lead Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total leads</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {summary.total}
            </p>
          </article>
          <article className="rounded-2xl border border-blue-100 bg-blue-50 p-6 shadow-sm">
            <p className="text-sm font-medium text-blue-700">New leads</p>
            <p className="mt-2 text-3xl font-bold text-blue-900">
              {summary.new}
            </p>
          </article>
          <article className="rounded-2xl border border-amber-100 bg-amber-50 p-6 shadow-sm">
            <p className="text-sm font-medium text-amber-700">Contacted leads</p>
            <p className="mt-2 text-3xl font-bold text-amber-900">
              {summary.contacted}
            </p>
          </article>
        </section>

        <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="lead-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search leads
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="lead-search"
                type="search"
                placeholder="Search by name, email, or company"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-4 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
            </div>
          </div>
          <div className="sm:w-56">
            <label
              htmlFor="status-filter"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Filter by status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as "all" | LeadStatus)
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {FILTER_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        {feedback ? (
          <div
            role="status"
            className="mb-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            {feedback}
          </div>
        ) : null}

        {errorMessage ? (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4" />
            {errorMessage}
          </div>
        ) : null}

        {filteredLeads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Inbox className="mx-auto mb-4 h-10 w-10 text-slate-400" />
            <h2 className="text-lg font-semibold text-slate-900">
              No leads found
            </h2>
            <p className="mt-2 text-slate-600">
              {leads.length === 0
                ? "New enquiries from your website will appear here."
                : "Try changing your search or filter settings."}
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Contact
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Company
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Message
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Submitted
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td className="px-4 py-4 align-top text-sm font-medium text-slate-900">
                        {lead.fullName}
                      </td>
                      <td className="px-4 py-4 align-top text-sm text-slate-600">
                        <p>{lead.email}</p>
                        <p>{lead.phone || "—"}</p>
                      </td>
                      <td className="px-4 py-4 align-top text-sm text-slate-600">
                        {lead.company || "—"}
                      </td>
                      <td className="max-w-xs px-4 py-4 align-top text-sm text-slate-600">
                        {lead.message}
                      </td>
                      <td className="px-4 py-4 align-top">
                        <select
                          value={lead.status}
                          disabled={updatingLeadId === lead.id || isPending}
                          onChange={(event) =>
                            handleStatusChange(
                              lead.id,
                              event.target.value as LeadStatus,
                            )
                          }
                          className="rounded-lg border border-slate-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          aria-label={`Update status for ${lead.fullName}`}
                        >
                          {LEAD_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {LEAD_STATUS_LABELS[status]}
                            </option>
                          ))}
                        </select>
                        {updatingLeadId === lead.id ? (
                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                            <Loader2 className="h-3 w-3 animate-spin" />
                            Updating...
                          </p>
                        ) : (
                          <span
                            className={`mt-2 inline-flex rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass(lead.status)}`}
                          >
                            {LEAD_STATUS_LABELS[lead.status]}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 align-top text-sm text-slate-600">
                        {formatDate(lead.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4 lg:hidden">
              {filteredLeads.map((lead) => (
                <article
                  key={lead.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        {lead.fullName}
                      </h2>
                      <p className="text-sm text-slate-600">{lead.email}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${statusBadgeClass(lead.status)}`}
                    >
                      {LEAD_STATUS_LABELS[lead.status]}
                    </span>
                  </div>
                  <dl className="space-y-2 text-sm text-slate-600">
                    <div>
                      <dt className="font-medium text-slate-700">Phone</dt>
                      <dd>{lead.phone || "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-700">Company</dt>
                      <dd>{lead.company || "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-700">Message</dt>
                      <dd>{lead.message}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-700">Submitted</dt>
                      <dd>{formatDate(lead.createdAt)}</dd>
                    </div>
                  </dl>
                  <label className="mt-4 block text-sm font-medium text-slate-700">
                    Update status
                    <select
                      value={lead.status}
                      disabled={updatingLeadId === lead.id || isPending}
                      onChange={(event) =>
                        handleStatusChange(
                          lead.id,
                          event.target.value as LeadStatus,
                        )
                      }
                      className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {LEAD_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {LEAD_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </label>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
