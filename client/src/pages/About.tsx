import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const gallery = [
  { src: "/about/jpg1.jpeg", title: "Tunga Bhadra River from Maps" },
  { src: "/about/jpg3.jpeg", title: "Poisionous Sewage Water Line" },
  { src: "/about/jpg2.jpeg", title: "Meeting Point" },
  { src: "/about/jpg4.jpeg", title: "Cauveri River" },
  { src: "/about/jpg5.jpeg", title: "Polluted Ganga River" },
  { src: "/about/jpg6.jpeg", title: "Polluted Ganga River" },
  { src: "/about/jpg7.jpeg", title: "Field Installation" },
  { src: "/about/jpg8.jpeg", title: "Field Installation" },
  { src: "/about/jpg9.jpeg", title: "Field Installation" },
];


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
          <h1 className="text-4xl md:text-5xl font-serif font-bold">
            {t("about.title")}
          </h1>

          <div className="prose prose-lg dark:prose-invert mx-auto">
            <p className="text-muted-foreground leading-relaxed">
              {t("about.bio")}
            </p>
          </div>
        </motion.section>

        {/* About Images */}
{/* First 6 images – normal */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {gallery.slice(0, 6).map((item, i) => (
    <div key={i} className="text-center space-y-3">

      <div className="overflow-hidden rounded-xl shadow-lg h-[220px]">
        <motion.img
          src={item.src}
          whileHover={{ scale: 1.1 }}
          className="w-full h-full object-cover cursor-pointer"
        />
      </div>

      <p className="text-muted-foreground text-sm">
        {item.title}
      </p>

    </div>
  ))}
</div>


{/* Last 3 images – ONE title */}
<div className="space-y-4">

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {gallery.slice(6, 9).map((item, i) => (
      <div key={i} className="overflow-hidden rounded-xl shadow-lg h-[220px]">

        <motion.img
          src={item.src}
          whileHover={{ scale: 1.1 }}
          className="w-full h-full object-cover cursor-pointer"
        />

      </div>
    ))}
  </div>

  <p className="text-center text-muted-foreground text-sm">
    Conditions of Rivers in India getting daily Polluted by the Millions of litres of Sewage Water
  </p>

</div>
      </div>
    </div>
  );
}
