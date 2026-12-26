import React from "react";
import slugify from "react-slugify";
import data from "./data";

export function IndexPage() {
  return (
    <div className="max-w-2xl self-center mx-8">
      <Nav />
      <Header />
      <Main>
        <ExperienceSection />
        <EducationSection />
      </Main>
    </div>
  );
}

export function Head() {
  return (
    <>
      <meta charSet="utf-8" />
      <title>{data.name + " - " + data.description}</title>
      <meta name="description" content={data.description} />
      <meta
        name="viewport"
        content="width=device-width,initial-scale=1,viewport-fit=cover"
      />
      <link
        rel="preload"
        href="/hanken.ttf"
        as="font"
        type="font/ttf"
        crossOrigin=""
      />
      <link
        rel="preload"
        href="/hanken--semibold.ttf"
        as="font"
        type="font/ttf"
        crossOrigin=""
      />
      <link
        rel="preload"
        href="/hanken--light.ttf"
        as="font"
        type="font/ttf"
        crossOrigin=""
      />
      <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      <link href="/favicon.ico" rel="icon" type="image/x-icon" sizes="96x96" />
      <link href="/favicon.png" rel="icon" type="image/png" sizes="144x144" />
    </>
  );
}

function Main({ children }: React.PropsWithChildren) {
  return <main className="gap-8 mb-16">{children}</main>;
}

function Nav() {
  return (
    <nav className="flex-row flex-wrap justify-between gap-4 pt-8 md:pt-16">
      <div className="flex-row flex-wrap gap-4">
        {data.externalLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            className="underline transition-colors underline-offset-4 hover:text-(--swatch--200)"
          >
            {link.text}
          </a>
        ))}
      </div>
      {data.internalLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          className="underline transition-colors underline-offset-4 hover:text-(--swatch--200)"
        >
          {link.text}
        </a>
      ))}
    </nav>
  );
}

function Header() {
  return (
    <header role="banner" className="my-16 gap-4">
      <h1 className="text-6xl md:text-7xl font-semibold text-center">
        {data.name}
      </h1>
      <div className="max-w-xl self-center">
        <p className="text-xl text-center text-balance">
          {data.descriptionMarkup}
        </p>
      </div>
    </header>
  );
}

function ExperienceSection() {
  return (
    <section aria-labelledby="section-header-experience">
      <h2 id="section-header-experience" className="sr-only">
        Experience
      </h2>
      <div role="list" className="gap-8">
        {data.experience.map((item) => {
          const id = slugify(item.heading);

          return (
            <div
              role="listitem"
              className="border border-(--swatch--700) rounded-lg p-8"
              key={id}
              aria-labelledby={id}
            >
              <h3
                id={id}
                aria-owns={id + " " + id + "-detail"}
                className="text-2xl font-semibold"
              >
                {item.heading}
              </h3>
              <p id={id + "-detail"}>{item.detail}</p>
              <Dates startDate={item.startDate} endDate={item.endDate} />
              <ul role="list" className="list-disc pl-4 my-4 gap-2">
                {item.contentMarkup}
              </ul>
              <h4 className="sr-only">Technologies Used</h4>
              <ul className="gap-2 flex-row flex-wrap justify-end" role="list">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs border border-(--swatch--700) rounded-lg px-2 py-1"
                    data-tag={tag.toLowerCase()}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section aria-labelledby="section-header-education">
      <h2 id="section-header-education" className="sr-only">
        Education
      </h2>
      <div role="list" className="gap-8">
        {data.education.map((item) => {
          const id = slugify(item.heading);

          return (
            <div
              role="listitem"
              className="border border-(--swatch--700) rounded-lg p-8"
              key={id}
              aria-labelledby={id}
            >
              <h3
                id={id}
                aria-owns={id + " " + id + "-detail"}
                className="text-2xl font-semibold"
              >
                {item.heading}
              </h3>
              <p id={id + "-detail"}>{item.detail}</p>
              <Dates startDate={item.startDate} endDate={item.endDate} />
              <ul role="list" className="list-disc pl-4 my-4 gap-2">
                {item.contentMarkup}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Dates({ startDate, endDate }: { startDate: string; endDate: string }) {
  const isPresent = endDate === "Present";

  const shortMonthFormatter = Intl.DateTimeFormat("en-US", {
    month: "short",
  });

  const longMonthFormatter = Intl.DateTimeFormat("en-US", {
    month: "long",
  });

  const numericMonthFormatter = Intl.DateTimeFormat("en-US", {
    month: "2-digit",
  });

  const numericYearFormatter = Intl.DateTimeFormat("en-US", {
    year: "numeric",
  });

  type DateParts = {
    isPresent: boolean;
    shortMonth: string;
    longMonth: string;
    numericMonth: string;
    year: string;
  };

  const startDateParts: DateParts = {
    isPresent: false,
    shortMonth:
      shortMonthFormatter
        .formatToParts(new Date(startDate))
        .find((part) => part.type === "month")?.value ?? "",
    longMonth:
      longMonthFormatter
        .formatToParts(new Date(startDate))
        .find((part) => part.type === "month")?.value ?? "",
    numericMonth:
      numericMonthFormatter
        .formatToParts(new Date(startDate))
        .find((part) => part.type === "month")?.value ?? "",
    year:
      numericYearFormatter
        .formatToParts(new Date(startDate))
        .find((part) => part.type === "year")?.value ?? "",
  };

  const endDateParts: DateParts = {
    isPresent,
    ...(isPresent
      ? {
          shortMonth: "",
          longMonth: "",
          numericMonth: "",
          year: "",
        }
      : {
          shortMonth:
            shortMonthFormatter
              .formatToParts(new Date(endDate))
              .find((part) => part.type === "month")?.value ?? "",
          longMonth:
            longMonthFormatter
              .formatToParts(new Date(endDate))
              .find((part) => part.type === "month")?.value ?? "",
          numericMonth:
            numericMonthFormatter
              .formatToParts(new Date(endDate))
              .find((part) => part.type === "month")?.value ?? "",
          year:
            numericYearFormatter
              .formatToParts(new Date(endDate))
              .find((part) => part.type === "year")?.value ?? "",
        }),
  };

  const getDisplayFormat = ({ isPresent, shortMonth, year }: DateParts) => {
    return (
      <>
        {isPresent ? "Present" : shortMonth}
        {isPresent ? null : <span className="dates__date__year"> {year}</span>}
      </>
    );
  };

  const startDateDisplay = getDisplayFormat(startDateParts);
  const endDateDisplay = getDisplayFormat(endDateParts);

  return (
    <p>
      <span>{startDateDisplay}</span>
      <span> &ndash; </span>
      {isPresent ? (
        <span>{endDateDisplay}</span>
      ) : (
        <span>{endDateDisplay}</span>
      )}
    </p>
  );
}
