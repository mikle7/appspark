import { containerVariants, itemVariants } from "@/lib/animation-variants";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const painPoints = [
  {
    title: "Platform Dependency Prison",
    description: "Being held hostage by no-code platforms that control your business, raise prices, and limit your growth",
  },
  {
    title: "Developer Bottleneck Hell", 
    description: "Waiting weeks for simple changes while opportunities slip away because you can't communicate in tech language",
  },
  {
    title: "Competitor Speed Disadvantage",
    description: "Watching others launch faster because they understand the language of technology and can partner with AI effectively",
  },
  {
    title: "Innovation Ceiling Frustration",
    description: "Hitting walls you can't break through because you're locked into someone else's limited vision of what's possible",
  },
  {
    title: "Business Control Illusion",
    description: "Thinking you own your business when platforms control your data, features, and future — one policy change away from disaster",
  },
];

export default function PainPoints() {
  return (
    <motion.div
      className="w-full max-w-4xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible">
      <motion.div variants={itemVariants}>
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground sm:text-3xl">
          💔 Why Smart Entrepreneurs Are Trapped:
        </h2>
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-4 sm:gap-6">
        {painPoints.map((painPoint, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-start gap-3 rounded-lg border border-red-200/30 bg-red-50/20 p-4 transition-colors duration-200 hover:border-red-300/50 dark:border-red-900/30 dark:bg-red-950/20 dark:hover:border-red-800/50">
            <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
            <div>
              <h3 className="text-base font-semibold text-card-foreground sm:text-lg">
                {painPoint.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                {painPoint.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}