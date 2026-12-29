export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",

    name: "Chandler Pruett",

    url: "https://chandlerpruett.com",

    image: "https://chandlerpruett.com/images/profile/profile-placeholder.png",

    jobTitle: "Software Engineer",

    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Florida Atlantic University" },
      { "@type": "CollegeOrUniversity", name: "Eastern Florida State College" },
    ],

    description:
      "Florida Atlantic University Computer Science graduate, magna cum laude, with minors in Artificial Intelligence and Cybersecurity. Seeking full-time software engineering, systems engineering, AI/ML, and cybersecurity roles.",

    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python",
      "Flask",
      "Next.js",
      "React",
      "TypeScript",
      "Backend Development",
      "SQL",
      "Software Architecture",
      "Cybersecurity",
      "Systems Engineering",
      "Swift",
      "SwiftUI",
      "SwiftData",
    ],

    sameAs: [
      "https://github.com/CPruett24",
      "https://www.linkedin.com/in/chandler-pruett",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
