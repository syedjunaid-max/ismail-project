import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js / Express", level: 85 },
  { name: "PostgreSQL / Prisma", level: 80 },
  { name: "Tailwind CSS", level: 95 },
  { name: "AWS / Docker", level: 75 },
];

const experience = [
  {
    role: "Senior Frontend Engineer",
    company: "Tech Corp Inc.",
    period: "2021 - Present",
    desc: "Leading the frontend team, architecting scalable solutions using React and TypeScript."
  },
  {
    role: "Full Stack Developer",
    company: "Creative Studio",
    period: "2019 - 2021",
    desc: "Built full-stack applications for diverse clients using MERN stack."
  },
  {
    role: "Junior Developer",
    company: "StartUp Hub",
    period: "2018 - 2019",
    desc: "Collaborated on UI implementation and API integration."
  }
];

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-20">
        
        {/* Bio Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold">{t("about.title")}</h1>
          <p className="text-xl text-primary/60">{t("about.subtitle")}</p>
          <div className="prose prose-lg dark:prose-invert mx-auto">
            <p className="text-muted-foreground leading-relaxed">
              {t("about.bio")}
            </p>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-serif font-bold mb-8">{t("about.skills")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Experience Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-serif font-bold mb-8">{t("about.experience")}</h2>
          <div className="relative border-l border-border ml-3 space-y-12">
            {experience.map((item, index) => (
              <div key={index} className="pl-8 relative group">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-border group-hover:bg-primary transition-colors" />
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <h3 className="text-xl font-bold">{item.role}</h3>
                    <Badge variant="secondary" className="w-fit">{item.period}</Badge>
                  </div>
                  <p className="text-primary/80 font-medium">{item.company}</p>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
}
