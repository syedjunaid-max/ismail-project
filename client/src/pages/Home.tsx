import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <h2 className="text-primary/60 font-medium text-lg mb-4">{t("hero.greeting")}</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
            Ismail Zabiulla
            <span className="block text-3xl md:text-4xl text-muted-foreground font-sans font-normal mt-2">
              {t("hero.role")}
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button size="lg" className="rounded-full px-8 text-base">
                {t("hero.cta_contact")} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="/Issu Bhai Ka Resume.pdf" download>
  <Button variant="outline" size="lg" className="rounded-full px-8 text-base">
    {t("hero.cta_resume")} <Download className="ml-2 h-4 w-4" />
  </Button>
</a>

          </div>
        </motion.div>

        {/* Image/Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-76 h-76 md:w-65 md:h-65">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl" />
            {/* Unsplash portrait photo - professional woman developer */}
            <img
              src="/IssuBhai.png"
              alt="Profile"
              className="relative w-full h-full object-cover rounded-[2em] shadow-2xl border-4 border-background rotate-3 hover:rotate-0 transition-transform duration-500"
              />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
