export default {
  name: "Michael Puckett",
  description:
    "Creative technologist with extensive experience building user-friendly digital products.",
  descriptionMarkup: (
    <>
      I'm a <b>creative technologist</b> with extensive experience building
      user-friendly digital products.
    </>
  ),
  externalLinks: [
    {
      href: "mailto:michael@puckett.contact",
      text: "Email",
    },
    {
      href: "https://linkedin.com/in/michaelcpuckett",
      text: "LinkedIn",
    },
    {
      href: "https://github.com/michaelcpuckett",
      text: "Github",
    },
  ],
  internalLinks: [
    {
      href: "/michael_puckett_resume.pdf",
      text: "PDF Résumé",
    },
  ],
  experience: [
    {
      heading: "Self-Employed (LLC)",
      detail: "Software Engineer",
      startDate: "January 2024",
      endDate: "Present",
      contentMarkup: (
        <>
          <li>
            Engineering scalable, high-performance applications for startups and
            agencies, including native mobile apps with React Native and web
            apps using Next.js.
          </li>
          <li>
            Integrating AI-driven capabilities including intelligent
            suggestions, personalized recommendations, and dynamic content
            generation, leveraging embeddings and large language models.
          </li>
        </>
      ),
      tags: ["React", "React Native", "Next.js", "TypeScript", "AI"],
    },
    {
      heading: "Google",
      detail: "UX Engineer",
      startDate: "May 2021",
      endDate: "December 2023",
      contentMarkup: (
        <>
          <li>
            Developed production web interfaces with clean, efficient, and
            maintainable TypeScript code, optimizing for performance and
            scalability.
          </li>
          <li>
            Subject Matter Expert (SME) for accessibility compliance,
            championing inclusive design principles and ensuring that UIs met or
            exceeded WCAG standards.
          </li>
          <li>
            Played a pivotal role in multiple successful launches, including the
            belonging.google domain, the pride.google domain, and the annual
            Year in Search experience.
          </li>
          <li>
            Architected coding scaffolds to simplify the creation of new
            projects.
          </li>
        </>
      ),
      tags: ["TypeScript"],
    },
    {
      heading: "LiveSchool",
      detail: "UI Architect",
      startDate: "August 2018",
      endDate: "May 2021",
      contentMarkup: (
        <>
          <li>
            Upgraded a large codebase to Vue 2 and integrated Firebase for
            real-time changes that reflected immediately across open tabs and
            devices.
          </li>
          <li>
            Collaborated closely with designers and stakeholders to craft
            architectural artifacts, including diagrams and documentation.
          </li>
        </>
      ),
      tags: ["Vue"],
    },
    {
      heading: "Humana",
      detail: "Web Developer",
      startDate: "December 2016",
      endDate: "July 2018",
      contentMarkup: (
        <>
          <li>
            Built a library of accessible Vue 2 components for one of the
            nation's largest health insurance companies.
          </li>
        </>
      ),
      tags: ["Vue"],
    },
    {
      heading: "Apple",
      detail: "UI Engineer",
      startDate: "October 2013",
      endDate: "June 2016",
      contentMarkup: (
        <>
          <li>
            Built interfaces to support product launches and transactions on
            Apple.com.
          </li>
          <li>
            Led a successful project to harmonize competing corporate design
            systems and implemented major pieces of a unified SCSS library.
          </li>
          <li>
            Prepared coding guidelines for use by large engineering teams.
          </li>
          <li>Directed offshore teams to implement tools and libraries.</li>
        </>
      ),
      tags: ["JavaScript"],
    },
    {
      heading: "CNN",
      detail: "Web Developer",
      startDate: "April 2013",
      endDate: "October 2013",
      contentMarkup: (
        <>
          <li>
            Helped to re-platform CNN.com from Java to Node.js, improving
            feature velocity and resulting in more ergonomic and maintainable
            code.
          </li>
          <li>
            Created a responsive styling library for many possible page layouts.
          </li>
        </>
      ),
      tags: ["JavaScript", "Node.js"],
    },
    {
      heading: "iostudio",
      detail: "Web Developer",
      startDate: "January 2012",
      endDate: "March 2013",
      contentMarkup: (
        <>
          <li>
            Built client marketing websites and web apps for clients in an
            advertising agency environment.
          </li>
          <li>
            Implemented the first responsive redesign of NationalGuard.com.
          </li>
        </>
      ),
      tags: ["JavaScript"],
    },
    {
      heading: "Fruit of the Loom",
      detail: "Web Developer",
      startDate: "October 2011",
      endDate: "January 2012",
      contentMarkup: (
        <>
          <li>Designed and developed a relaunch of Jerzees.com.</li>
          <li>
            Helped maintain all Fruit of the Loom websites, including Fruit.com.
          </li>
        </>
      ),
      tags: ["JavaScript"],
    },
    {
      heading: "2-Com",
      detail: "Designer/Developer",
      startDate: "March 2010",
      endDate: "October 2011",
      contentMarkup: (
        <>
          <li>
            Helped build a web app that generated print marketing materials for
            small businesses, using JavaScript and XML technologies.
          </li>
        </>
      ),
      tags: ["JavaScript"],
    },
  ],
  education: [
    {
      heading: "Western Kentucky University",
      detail: "B.A., Interactive Advertising & Graphic Design",
      startDate: "August 2005",
      endDate: "December 2009",
      contentMarkup: (
        <>
          <li>
            Coursework included Digital Illustration, Motion Graphics,
            Typography, Creative Strategy, Journalism, Copywriting, and PR.
          </li>
          <li>
            Interned at Imagewest, WKU's design studio, as a web developer.
          </li>
          <li>
            Interned for the municipal website for the City of Bowling Green, as
            a web developer.
          </li>
          <li>
            Interned at the College Heights Herald, WKU's newspaper, as a print
            designer.
          </li>
          <li>Graduated Summa Cum Laude (3.9 GPA).</li>
        </>
      ),
      tags: ["HTML", "CSS", "JavaScript"],
    },
  ],
};
