import { containerVariants, itemVariants } from "@/lib/animation-variants";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const painPoints = [
  {
    title: "$30K-$100K+ Development Costs",
    description: "Hiring agencies or developers that drain your budget",
  },
  {
    title: "6+ Month Development Cycles", 
    description: "Waiting endlessly while your competition moves ahead",
  },
  {
    title: "No-Code Platform Limitations",
    description: "Hitting walls you can't break through, paying monthly fees forever",
  },
  {
    title: "Code You Don't Own",
    description: "Being trapped by platform lock-in with zero customization control",
  },
  {
    title: "Missed Market Opportunities",
    description: "Watching others launch while you're still \"in development\"",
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
          🚫 Stop Wasting Time and Money on:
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