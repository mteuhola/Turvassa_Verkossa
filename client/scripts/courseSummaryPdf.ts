import { resolve } from "node:path";
import { readFile } from "node:fs/promises";
import PDFDocument from "pdfkit";
import type { Plugin } from "vite";
import {
  courseIntroductions,
  investmentTheory,
  passwordTheory,
  phishingTheory,
  romanceTheory,
  type TheoryContent,
} from "../src/pages/Theory/theoryData";

const filename = "kurssien-tiivistelma.pdf";
const courses: {
  title: string;
  color: string;
  lessons: { content: TheoryContent; heading?: string }[];
}[] = [
  {
    title: "Salasanojen turvallisuus",
    color: "#085041",
    lessons: [
      { content: courseIntroductions.passwords },
      { content: passwordTheory },
    ],
  },
  {
    title: "Vaaralliset viestit",
    color: "#0c447c",
    lessons: [
      { content: courseIntroductions.phishing },
      { content: phishingTheory },
    ],
  },
  {
    title: "Liian hyvää ollakseen totta",
    color: "#72243e",
    lessons: [
      { content: courseIntroductions["financial-fraud"] },
      { content: investmentTheory, heading: "Sijoitushuijaukset:" },
      { content: romanceTheory, heading: "Romanssihuijaukset:" },
    ],
  },
];

async function createSummary(publicDir: string) {
  const doc = new PDFDocument({
    size: "A4",
    margin: 28,
    pdfVersion: "1.5",
    tagged: true,
    displayTitle: true,
    lang: "fi",
    info: { Title: "Turvassa Verkossa: Kurssien tiivistelmä" },
  });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const completed = new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });

  const left = doc.page.margins.left;
  const documentStructure = doc.struct("Document");
  doc.addStructure(documentStructure);
  const right = doc.page.width - doc.page.margins.right;
  const title = "Turvassa Verkossa";
  doc.font("Times-Bold").fontSize(28);
  const logoSize = 31;
  const gap = 6;
  const shieldY = doc.y - 6;
  const brandLeft =
    (doc.page.width - doc.widthOfString(title) - gap - logoSize) / 2;
  const shield = await readFile(
    resolve(publicDir, "../src/assets/shield.svg"),
    "utf8",
  );
  doc
    .markContent("Artifact", { type: "Layout" })
    .save()
    .translate(brandLeft, shieldY)
    .scale(logoSize / 24)
    .lineWidth(1.5)
    .lineCap("round")
    .lineJoin("round");
  for (const [, path] of shield.matchAll(/<path\s+d="([^"]+)"/g)) {
    doc.path(path).stroke("#865c3a");
  }
  doc.restore().endMarkedContent();
  documentStructure.add(
    doc.struct("P", {}, () => {
      doc.fillColor("#513b2a").text(title, brandLeft + logoSize + gap, doc.y);
    }),
  );
  documentStructure.add(
    doc.struct("H1", {}, () => {
      doc
        .font("Helvetica")
        .fontSize(15)
        .text("Kurssien tiivistelmä", left, doc.y, { align: "center" });
    }),
  );
  const sprite = resolve(publicDir, "images/course-characters.png");
  const portraitSize = 68;
  const portraitX = right - portraitSize;

  for (const [index, course] of courses.entries()) {
    const section = doc.struct("Sect");
    documentStructure.add(section);
    const top = doc.y + 9;
    doc.markContent("Artifact", { type: "Layout" });
    doc.moveTo(left, top).lineTo(right, top).strokeColor("#b8aa9b").stroke();
    const portraitY = top + 8;
    doc
      .save()
      .circle(
        portraitX + portraitSize / 2,
        portraitY + portraitSize / 2,
        portraitSize / 2,
      )
      .clip();
    doc.image(sprite, portraitX - index * portraitSize, portraitY, {
      width: portraitSize * 3,
    });
    doc.restore().endMarkedContent();
    section.add(
      doc.struct("H2", {}, () => {
        doc
          .font("Times-Bold")
          .fontSize(18)
          .fillColor(course.color)
          .text(course.title, left, portraitY);
      }),
    );
    for (const { content, heading } of course.lessons) {
      if (heading) {
        section.add(
          doc.struct("H3", {}, () => {
            doc
              .font("Helvetica-Bold")
              .fontSize(13.5)
              .fillColor(course.color)
              .text(heading, left, doc.y + 8);
          }),
        );
      }
      doc.font("Helvetica").fontSize(12).fillColor("#292522");
      const recap = content.sections.find((section) => "reminders" in section);
      if (!recap)
        throw new Error(`Missing course reminders for ${course.title}`);
      const list = doc.struct("L");
      section.add(list);
      for (const reminder of recap.reminders) {
        const y = doc.y + 5;
        const textRight =
          y < portraitY + portraitSize + 3 ? portraitX - 10 : right;
        doc
          .markContent("Artifact", { type: "Layout" })
          .circle(left + 2, y + 6, 1.4)
          .fill()
          .endMarkedContent();
        const item = doc.struct("LI");
        list.add(item);
        const body = doc.struct("LBody");
        item.add(body);
        body.add(
          doc.struct("P", {}, () => {
            doc.text(reminder, left + 11, y, {
              width: textRight - left - 11,
              lineGap: 2,
            });
          }),
        );
      }
    }
  }
  doc.end();
  return completed;
}

export function courseSummaryPdf(): Plugin {
  let publicDir: string;
  return {
    name: "course-summary-pdf",
    configResolved(config) {
      publicDir = config.publicDir;
    },
    configureServer(server) {
      server.middlewares.use(
        `/${filename}`,
        async (_request, response, next) => {
          try {
            const pdf = await createSummary(publicDir);
            response.setHeader("Content-Type", "application/pdf");
            response.end(pdf);
          } catch (error) {
            next(error);
          }
        },
      );
    },
    async generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: filename,
        source: await createSummary(publicDir),
      });
    },
  };
}
