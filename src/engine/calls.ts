import type { Call, CallStatus, EvaluatedCall, ProgrammeStatus } from "./types.js";

const MS_PER_DAY = 86_400_000;

/** Whole calendar days from fromIso to toIso (negative when toIso is earlier). */
export function daysBetween(fromIso: string, toIso: string): number {
  const from = Date.parse(fromIso + "T00:00:00Z");
  const to = Date.parse(toIso + "T00:00:00Z");
  return Math.floor((to - from) / MS_PER_DAY);
}

/** True when a criterion has not been verified within maxDays (default 90). */
export function isVerificationStale(verifiedAt: string, today: string, maxDays = 90): boolean {
  return daysBetween(verifiedAt, today) > maxDays;
}

export function evaluateCall(
  call: Call,
  today: string,
  programmeStatus: ProgrammeStatus,
): EvaluatedCall {
  const leadTimeDays = call.lead_time_days ?? 0;
  const requires = call.requires ?? [];

  if (call.deadline === null) {
    const status: CallStatus =
      programmeStatus === "closed"
        ? "closed"
        : programmeStatus === "to_confirm"
          ? "to_confirm"
          : programmeStatus === "upcoming"
            ? "upcoming"
            : "continuous";
    return {
      label: call.label,
      opens_at: call.opens_at,
      deadline: null,
      status,
      reachable: status === "continuous",
      days_remaining: null,
      lead_time_days: leadTimeDays,
      requires,
      lead_time_note: call.lead_time_note,
    };
  }

  const remaining = daysBetween(today, call.deadline);
  let status: CallStatus;
  if (remaining < 0 || programmeStatus === "closed") {
    status = "closed";
  } else if (programmeStatus === "to_confirm") {
    status = "to_confirm";
  } else if (call.opens_at && daysBetween(today, call.opens_at) > 0) {
    status = "upcoming";
  } else {
    status = "open";
  }

  const reachable =
    status !== "closed" &&
    status !== "to_confirm" &&
    remaining >= leadTimeDays;

  return {
    label: call.label,
    opens_at: call.opens_at,
    deadline: call.deadline,
    status,
    reachable,
    days_remaining: remaining,
    lead_time_days: leadTimeDays,
    requires,
    lead_time_note: call.lead_time_note,
  };
}

/**
 * Select the next reachable deadline for a programme.
 * Prefers the earliest dated call that is still reachable given lead_time_days.
 * Falls back to a reachable continuous call when no dated call is reachable.
 */
export function selectNextReachableDeadline(calls: EvaluatedCall[]): EvaluatedCall | null {
  const datedReachable = calls
    .filter((c) => c.reachable && c.deadline !== null)
    .sort((a, b) => (a.deadline! < b.deadline! ? -1 : a.deadline! > b.deadline! ? 1 : 0));

  if (datedReachable.length > 0) {
    return datedReachable[0];
  }

  const continuousReachable = calls.find((c) => c.reachable && c.deadline === null);
  return continuousReachable ?? null;
}
