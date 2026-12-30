"use client";
import Image from "next/image";
import { useState } from "react";
import { Download, Check } from "lucide-react";

interface ArticleItem {
  id: string;
  img: string;
  title: string;
  subtitle: string;
  summary: string[];
}

function escapePdfText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars = 78): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadArticlePdf(article: ArticleItem) {
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const ops: string[] = [
    "BT",
    "/F2 11 Tf",
    "0.969 0.243 0.365 rg",
    "50 770 Td",
    "(SKILLKWIZ RESOURCES  |  ARTICLE) Tj",
    "/F2 19 Tf",
    "0 0.255 0.553 rg",
  ];

  wrapText(article.title, 44).forEach((line, idx) => {
    ops.push(idx === 0 ? "0 -30 Td" : "0 -24 Td");
    ops.push(`(${escapePdfText(line)}) Tj`);
  });

  ops.push("/F2 12 Tf", "0.25 0.25 0.25 rg", "0 -24 Td");
  ops.push(`(${escapePdfText(article.subtitle)}) Tj`);

  ops.push("/F1 9 Tf", "0.5 0.5 0.5 rg", "0 -18 Td");
  ops.push(`(Published: ${escapePdfText(dateStr)}   |   SkillKwiz Editorial Team) Tj`);

  ops.push("/F1 11 Tf", "0.12 0.12 0.12 rg", "0 -28 Td");

  article.summary.forEach((paragraph) => {
    wrapText(paragraph, 78).forEach((line) => {
      ops.push(`(${escapePdfText(line)}) Tj`);
      ops.push("0 -16 Td");
    });
    ops.push("0 -10 Td");
  });

  ops.push("/F2 12 Tf", "0 0.255 0.553 rg", "0 -12 Td");
  ops.push("(Key Takeaways) Tj");
  ops.push("/F1 11 Tf", "0.12 0.12 0.12 rg", "0 -18 Td");
  ops.push("(- Prioritize continuous, measurable skill verification over resumes alone.) Tj");
  ops.push("0 -16 Td");
  ops.push("(- Combine structured assessments with real-world practice for lasting retention.) Tj");
  ops.push("0 -16 Td");
  ops.push("(- Stay agile by revisiting high-impact skills every quarter.) Tj");

  ops.push("/F1 9 Tf", "0.5 0.5 0.5 rg", "0 -36 Td");
  ops.push("(Downloaded from SkillKwiz - Verified Skills, Simplified Hiring.) Tj");
  ops.push("ET");

  const streamContent = ops.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = article.title.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = url;
  link.download = `${safeName}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const blogPosts: ArticleItem[] = [
  {
    id: "upskilling",
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    summary: [
      "Rapid shifts in AI, cloud computing, and digital tooling mean that technical and workplace skills evolve faster than ever before. Professionals who actively invest in upskilling consistently unlock better career mobility and higher compensation.",
      "Employers increasingly look for verified proof of capability rather than static credentials. Structured skill assessments help learners pinpoint exact knowledge gaps and focus their study time where it creates the biggest impact.",
      "By turning learning into a continuous habit—setting quarterly goals, practicing on realistic scenarios, and validating mastery—both individuals and hiring teams stay ahead of market change.",
    ],
  },
  {
    id: "gamified",
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    summary: [
      "Gamified learning taps into core motivational principles: clear milestones, instant feedback, and visible progress. Instead of passive reading, learners stay actively engaged through interactive challenges and timed skill drills.",
      "Research shows that frequent low-stakes testing strengthens memory recall far more effectively than cramming. Streaks, badges, and percentile benchmarks encourage learners to return consistently and reinforce weak areas.",
      "For organizations, pairing gamified preparation with proctored verification delivers both stronger candidate engagement and trustworthy, objective skill scores.",
    ],
  },
  {
    id: "soft-vs-hard",
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    summary: [
      "Hard skills—such as coding, data analysis, and system design—prove you can execute core job tasks effectively. Soft skills—such as clear communication, adaptability, and collaboration—determine how well you amplify a team.",
      "High-performing teams rarely choose one over the other. Technical specialists need strong communication to align with stakeholders, while leaders benefit from understanding the systems their teams build.",
      "SkillKwiz assessments help organizations evaluate both dimensions together, creating well-rounded hiring decisions backed by verified data instead of guesswork.",
    ],
  },
];

const secondaryPosts: ArticleItem[] = [
  {
    id: "tech-skills",
    img: "/images/blogpage/4.png",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    summary: [
      "Across startups and global enterprises, demand remains strongest for cloud architecture, AI and machine learning engineering, cybersecurity, full-stack TypeScript and React development, data engineering, and DevOps automation.",
      "Other fast-growing capabilities include SQL and analytics fluency, API security, distributed systems design, and automated software testing—skills that translate directly into measurable business impact.",
      "Candidates who pair hands-on portfolio work with verified skill assessment scores stand out immediately in competitive hiring pipelines and move through technical interviews much faster.",
    ],
  },
  {
    id: "motivation",
    img: "/images/blogpage/5.png",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    summary: [
      "Motivation thrives on momentum. Breaking ambitious goals into small, weekly learning sprints prevents burnout and makes progress tangible right from day one.",
      "Connecting each new skill to a real outcome—shipping a small project, improving your daily workflow, or earning a verified assessment badge—turns abstract effort into rewarding achievement.",
      "Schedule dedicated short sessions, track your improvement over time, and celebrate every milestone. Consistency beats intensity every time when building lasting expertise.",
    ],
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const handleDownload = (article: ArticleItem) => {
    downloadArticlePdf(article);
    setDownloadedId(article.id);
    setTimeout(() => {
      setDownloadedId((current) => (current === article.id ? null : current));
    }, 2000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-4">
              Mastering Knowledge & Growth
            </h2>
            <p className="text-center max-w-3xl mx-auto mb-8">
              In a world of constant change, continuous learning is the key to
              success...
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-10">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="flex flex-col group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-4 overflow-hidden rounded-md">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{post.title}</h3>
                  <button
                    type="button"
                    onClick={() => handleDownload(post)}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium text-left transition-colors w-fit ${
                      downloadedId === post.id
                        ? "text-green-600"
                        : "text-[#00418d] hover:text-[#042578] hover:underline"
                    }`}
                  >
                    {downloadedId === post.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Article Downloaded!
                      </>
                    ) : (
                      <>
                        <span>{post.subtitle}</span>
                        <Download className="w-3.5 h-3.5 opacity-75" />
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {secondaryPosts.map((post) => (
              <div key={post.id} className="flex flex-col h-full group">
                <div className="relative h-60 mb-4 overflow-hidden rounded-md">
                  <Image
                    src={post.img}
                    alt={post.title}
                    width={580}
                    height={240}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <button
                  type="button"
                  onClick={() => handleDownload(post)}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium mb-4 text-left transition-colors w-fit ${
                    downloadedId === post.id
                      ? "text-green-600"
                      : "text-[#00418d] hover:text-[#042578] hover:underline"
                  }`}
                >
                  {downloadedId === post.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Article Downloaded!
                    </>
                  ) : (
                    <>
                      <span>{post.subtitle}</span>
                      <Download className="w-3.5 h-3.5 opacity-75" />
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Knowledge Articles */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6">
              Mastering Knowledge & Growth
            </h2>
            <p className="max-w-4xl mb-12">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/6.png"
                    alt="Online learning"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    The Future of Online Learning
                  </h3>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/7.png"
                    alt="Career skills"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    5 Essential Skills to Boost Your Career in 2025
                  </h3>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/8.png"
                    alt="Gamification"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    How Gamification Enhances Learning & Engagement
                  </h3>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/1.png"
                    alt="Career boost"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    Building Future-Ready Teams Through Assessments
                  </h3>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/4.png"
                    alt="Microlearning"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    The Power of Microlearning
                  </h3>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src="/images/blogpage/2.png"
                    alt="Learning revolution"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Trends to Watch in 2025
                  </p>
                  <h3 className="text-lg font-bold">
                    Revolutionizing the Way We Learn
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
