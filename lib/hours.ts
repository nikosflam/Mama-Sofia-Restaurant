import type { OpeningHours, Weekday } from "@/lib/site";

type OpeningHoursSummary =
  | {
      type: "none";
    }
  | {
      type: "range";
      days: string;
      periods: string;
    }
  | {
      type: "daily";
      entries: {
        day: string;
        periods: string;
      }[];
    };

const weekdayOrder: Weekday[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

function formatPeriods(periods: OpeningHours["periods"]) {
  return periods
    .map((period) => `${period.opensAt}-${period.closesAt}`)
    .join(", ");
}

export function groupOpeningHours(
  openingHours: OpeningHours[],
  weekdays: Record<Weekday, string>,
): OpeningHoursSummary {
  const firstDay = openingHours[0];
  const lastDay = openingHours[openingHours.length - 1];

  if (!firstDay || !lastDay) {
    return { type: "none" };
  }

  const sameHoursEveryDay = openingHours.every(
    ({ periods }) =>
      periods.length === firstDay.periods.length &&
      periods.every(
        (period, index) =>
          firstDay.periods[index]?.opensAt === period.opensAt &&
          firstDay.periods[index]?.closesAt === period.closesAt,
      ),
  );
  const consecutiveDays = openingHours.slice(1).every((entry, index) => {
    const previousDay = openingHours[index]?.day;
    return (
      previousDay !== undefined &&
      weekdayOrder.indexOf(entry.day) === weekdayOrder.indexOf(previousDay) + 1
    );
  });

  if (sameHoursEveryDay && consecutiveDays) {
    return {
      type: "range",
      days:
        openingHours.length === 1
          ? weekdays[firstDay.day]
          : `${weekdays[firstDay.day]}–${weekdays[lastDay.day]}`,
      periods: formatPeriods(firstDay.periods),
    };
  }

  return {
    type: "daily",
    entries: openingHours.map(({ day, periods }) => ({
      day: weekdays[day],
      periods: formatPeriods(periods),
    })),
  };
}
