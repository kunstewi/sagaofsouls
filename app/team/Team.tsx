"use client";
import Image from "next/image";
import { Globe } from "lucide-react";
import { motion } from "framer-motion";

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
      <path
        d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
        fill="currentColor"
      />
  </svg>
);

type team = {
  name: string;
  role: string;
  image: string;
  socials: {
    website: string;
    linkedin: string;
  };
}[];

const teamData: team = [
  {
    name: "Logan Dang",
    role: "WordPress Developer",
    image:
      "https://cdn.21st.dev/assets/localized/a15173e6535b3403cf75d3a251b152b66cb158540ae6fe0cef584477d25c296d.png",
    socials: {
      website: "",
      linkedin: "",
    },
  },
  {
    name: "Ana Belić",
    role: "Social Media Specialist",
    image:
      "https://cdn.21st.dev/assets/localized/642c6a86e5fbd3b161614c1493159ed72ba9f28fd64bbd3dac1aaf902841acbb.png",
    socials: {
      website: "",
      linkedin: "",
    },
  },
  {
    name: "Brian Hanley",
    role: "Product Designer",
    image:
      "https://cdn.21st.dev/assets/localized/16f617e9aa4511f685dd437418d90bcb53817ed5031cd822d60db98848ad536f.png",
    socials: {
      website: "",
      linkedin: "",
    },
  },
  {
    name: "Darko Stanković",
    role: "UI Designer",
    image:
      "https://cdn.21st.dev/assets/localized/90f8eb479a4a56a4da83ebf6be45a9ff73515b0af2cff481f665ea40189a8137.png",
    socials: {
      website: "",
      linkedin: "",
    },
  },
];

const Team = () => {
  return (
    <section>
      <div className="pb-8 sm:pb-16 lg:pb-20">
        <div className="flex flex-col items-center justify-center gap-8 md:gap-16">
          <div className="flex min-h-svh w-full flex-col items-center justify-center gap-[3svh] pt-[4svh] pb-[calc(5.5rem+env(safe-area-inset-bottom))] [--title-size:clamp(2rem,6svh,3.75rem)]">
            <motion.h1
              initial={{ y: -40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="text-center text-[length:var(--title-size)] leading-none font-medium"
            >
              Meet our <em className="text-primary">Team</em>
            </motion.h1>
            <div className="w-full px-5 sm:px-[max(20px,3vw)]">
              <svg aria-hidden="true" width="0" height="0" className="absolute">
                <defs>
                  <clipPath id="team-photo" clipPathUnits="objectBoundingBox">
                    <path d="
                      M .06 0 H .94 Q 1 0 1 .09
                      V .25 Q 1 .32 .965 .333 Q 1 .346 1 .416
                      V .584 Q 1 .654 .965 .667 Q 1 .68 1 .75
                      V .91 Q 1 1 .94 1 H .06 Q 0 1 0 .91
                      V .75 Q 0 .68 .035 .667 Q 0 .654 0 .584
                      V .416 Q 0 .346 .035 .333 Q 0 .32 0 .25
                      V .09 Q 0 0 .06 0 Z"
                    />
                  </clipPath>
                </defs>
              </svg>
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative mx-auto aspect-video w-full max-w-[min(96rem,150svh,calc((93svh_-_var(--title-size)_-_5.5rem_-_env(safe-area-inset-bottom))*16/9))]"
                style={{ clipPath: "url(#team-photo)" }}
              >
                <Image
                  src="/team.jpeg"
                  alt="Group gathered around a vintage car at an outdoor wedding"
                  fill
                  preload
                  sizes="(min-width: 1640px) 1536px, 94vw"
                  className="object-cover object-[50%_70%] transition-[filter] duration-300 hover:grayscale"
                />
              </motion.div>
            </div>
          </div>
          <motion.h2
            initial={{ y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-xl px-4 text-center text-3xl font-medium md:text-5xl"
          >
            Meet the creative minds behind <em className="text-primary">Saga of Souls</em>
          </motion.h2>
          <div className="grid w-full max-w-7xl px-4 sm:px-6 lg:px-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamData.map((value, index) => {
              return (
                <motion.div
                  key={value.name}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="group flex flex-col items-center justify-center gap-6"
                >
                  <Image
                    unoptimized
                    width={400}
                    height={500}
                    className="w-full h-auto group-hover:grayscale transition-all duration-300"
                    src={value.image}
                    alt={value.name}
                  />
                  <div className="w-full flex flex-col gap-4 items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <h3 className="text-2xl font-medium text-foreground">
                        {value.name}
                      </h3>
                      <p className="text-sm font-normal text-secondary">
                        {value.role}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={value.socials.website || undefined}
                        aria-label={`Website for ${value.name}`}
                        aria-disabled={!value.socials.website}
                        className="p-2 hover:bg-primary/10 rounded-full"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe size={16} />
                      </a>
                      <a
                        href={value.socials.linkedin || undefined}
                        aria-label={`LinkedIn for ${value.name}`}
                        aria-disabled={!value.socials.linkedin}
                        className="p-2 hover:bg-primary/10 rounded-full"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkedinIcon size={16} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
