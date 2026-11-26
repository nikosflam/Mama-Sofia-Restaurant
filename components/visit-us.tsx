import { site } from "@/lib/site";

type VisitUsProps = {
  locale: string;
  dictionary: {
    visitUs: string;
    phone: string;
    address: string;
    mapLink: string;
    openingHours: string;
    weekdays: {
      monday: string;
      tuesday: string;
      wednesday: string;
      thursday: string;
      friday: string;
      saturday: string;
      sunday: string;
    };
  };
};

export default function VisitUs({ locale, dictionary }: VisitUsProps) {
  const address = site.address[locale as "en" | "el"];
  const firstHours = site.openingHours[0];
  const lastHours = site.openingHours[site.openingHours.length - 1];
  const allHoursMatch = site.openingHours.every((hours) =>
    hours.periods.every((period, periodIndex) =>
      firstHours.periods[periodIndex]?.opensAt === period.opensAt &&
      firstHours.periods[periodIndex]?.closesAt === period.closesAt,
    ),
  );
  const hours = firstHours.periods
    .map((period) => `${period.opensAt}-${period.closesAt}`)
    .join(", ");
  const dayRange = allHoursMatch
    ? `${dictionary.weekdays[firstHours.day]}–${dictionary.weekdays[lastHours.day]}`
    : null;

  return (
    <section className="text-center">
      <h2>{dictionary.visitUs}</h2>

      <p>
        <strong>{dictionary.phone}: </strong>
        <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a>
      </p>

      <p>
        <strong>{dictionary.address}: </strong>
        {address}
      </p>

      <p>
        <a
          href={site.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {dictionary.mapLink}
        </a>
      </p>

      <div>
        <strong>{dictionary.openingHours}</strong>
        {dayRange ? (
          <p>
            {dayRange}: {hours}
          </p>
        ) : (
          site.openingHours.map((openingHours) => (
            <p key={openingHours.day}>
              {dictionary.weekdays[openingHours.day]}:{" "}
              {openingHours.periods
                .map((period) => `${period.opensAt}-${period.closesAt}`)
                .join(", ")}
            </p>
          ))
        )}
      </div>
    </section>
  );
}
