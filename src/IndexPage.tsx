import React from "react";
import slugify from "react-slugify";
import { Text, View } from "./components";
import data from "./data";

export function IndexPage() {
  return (
    <View className="max-w-2xl self-center mx-8">
      <Nav />
      <Header />
      <Main>
        <ExperienceSection />
        <EducationSection />
      </Main>
    </View>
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
        href="/hanken--bold.ttf"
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
  return (
    <View role="main" className="gap-8 mb-16">
      {children}
    </View>
  );
}

function Nav() {
  return (
    <View
      role="navigation"
      className="flex-row flex-wrap justify-between gap-4 pt-8 md:pt-16"
    >
      <View className="flex-row flex-wrap gap-4">
        {data.externalLinks.map((link) => (
          <Text
            key={link.href}
            href={link.href}
            hrefAttrs={{ target: "_blank" }}
            className="text-base underline transition-colors underline-offset-4 hover:text-(--swatch--200)"
          >
            {link.text}
          </Text>
        ))}
      </View>
      {data.internalLinks.map((link) => (
        <Text
          key={link.href}
          href={link.href}
          hrefAttrs={{ target: "_blank" }}
          className="text-base underline transition-colors underline-offset-4 hover:text-(--swatch--200)"
        >
          {link.text}
        </Text>
      ))}
    </View>
  );
}

function Header() {
  return (
    <View role="banner" className="my-16 gap-4">
      <Text
        role="heading"
        aria-level={1}
        className="text-6xl md:text-7xl font-semibold text-center"
      >
        {data.name}
      </Text>
      <View className="max-w-xl self-center">
        <Text className="text-xl text-center text-balance">
          {data.descriptionMarkup}
        </Text>
      </View>
    </View>
  );
}

function ExperienceSection() {
  return (
    <View role="region" aria-labelledby="section-header-experience">
      <Text
        role="heading"
        aria-level={2}
        id="section-header-experience"
        className="sr-only"
      >
        Experience
      </Text>
      <View role="list" className="gap-8">
        {data.experience.map((item) => {
          const id = slugify(item.heading);

          return (
            <View
              role="listitem"
              className="border border-(--swatch--700) rounded-lg p-8"
              key={id}
              aria-labelledby={id}
            >
              <Text
                role="heading"
                aria-level={3}
                id={id}
                aria-owns={id + " " + id + "-detail"}
                className="text-2xl font-semibold"
              >
                {item.heading}
              </Text>
              <Text id={id + "-detail"} className="text-base">
                {item.detail}
              </Text>
              <Dates startDate={item.startDate} endDate={item.endDate} />
              <View role="list" className="pl-4 my-4 gap-2">
                {item.bulletPoints.map((point, index) => (
                  <View
                    role="listitem"
                    key={index}
                    className="list-item list-disc"
                  >
                    <Text className="text-base">{point}</Text>
                  </View>
                ))}
              </View>
              <Text role="heading" aria-level={4} className="sr-only">
                Technologies Used
              </Text>
              <View
                role="list"
                className="gap-2 flex-row flex-wrap justify-end"
              >
                {item.tags.map((tag) => (
                  <View
                    role="listitem"
                    key={tag}
                    className="text-xs border border-(--swatch--700) rounded-lg px-2 py-1"
                  >
                    <Text>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function EducationSection() {
  return (
    <View role="region" aria-labelledby="section-header-education">
      <Text
        role="heading"
        aria-level={2}
        id="section-header-education"
        className="sr-only"
      >
        Education
      </Text>
      <View role="list" className="gap-8">
        {data.education.map((item) => {
          const id = slugify(item.heading);

          return (
            <View
              role="listitem"
              className="border border-(--swatch--700) rounded-lg p-8"
              key={id}
              aria-labelledby={id}
            >
              <Text
                role="heading"
                aria-level={3}
                id={id}
                aria-owns={id + " " + id + "-detail"}
                className="text-2xl font-semibold"
              >
                {item.heading}
              </Text>
              <Text id={id + "-detail"} className="text-base">
                {item.detail}
              </Text>
              <Dates startDate={item.startDate} endDate={item.endDate} />
              <View role="list" className="pl-4 my-4 gap-2">
                {item.bulletPoints.map((point, index) => (
                  <View
                    role="listitem"
                    key={index}
                    className="list-item list-disc"
                  >
                    <Text className="text-base">{point}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function Dates({ startDate, endDate }: { startDate: string; endDate: string }) {
  const isPresent = endDate === "Present";

  const shortMonthFormatter = Intl.DateTimeFormat("en-US", {
    month: "short",
  });

  const numericYearFormatter = Intl.DateTimeFormat("en-US", {
    year: "numeric",
  });

  type DateParts = {
    isPresent: boolean;
    shortMonth: string;
    year: string;
  };

  const startDateParts: DateParts = {
    isPresent: false,
    shortMonth:
      shortMonthFormatter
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
          year: "",
        }
      : {
          shortMonth:
            shortMonthFormatter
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
        {isPresent ? null : <Text> {year}</Text>}
      </>
    );
  };

  const startDateDisplay = getDisplayFormat(startDateParts);
  const endDateDisplay = getDisplayFormat(endDateParts);

  return (
    <Text className="text-base">
      {startDateDisplay} &ndash; {endDateDisplay}
    </Text>
  );
}
