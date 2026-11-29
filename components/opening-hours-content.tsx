import type { groupOpeningHours } from "@/lib/hours";

type OpeningHoursContentProps = {
  summary: ReturnType<typeof groupOpeningHours>;
  unavailableLabel: string;
};

export default function OpeningHoursContent({
  summary,
  unavailableLabel,
}: OpeningHoursContentProps) {
  if (summary.type === "none") {
    return unavailableLabel;
  }

  if (summary.type === "range") {
    return (
      <>
        {summary.days}: {summary.periods}
      </>
    );
  }

  return (
    <ul className="space-y-1">
      {summary.entries.map((entry) => (
        <li key={entry.day}>
          {entry.day}: {entry.periods}
        </li>
      ))}
    </ul>
  );
}
