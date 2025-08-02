import { containerVariants, itemVariants } from "@/lib/animation-variants";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const features = [
  "Go from idea to payment-accepting app in 24 hours (not 6+ months)",
  "Own your source code completely — modify, scale, and customize without limits",
  "Use AI as your coding partner to build 10x faster than traditional development",
  "Save $40K-$100K+ you'd waste on developers or agencies",
  "Break free from no-code limitations and monthly platform fees forever",
  "Deploy a professional MVP that actually converts visitors to customers",
];

export default function Features() {
  return (
    <motion.div
      className="w-full max-w-3xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible">
      <motion.div variants={itemVariants}>
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground sm:text-3xl">
          ✅ What You&apos;ll Achieve:
        </h2>
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-4 sm:gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-start gap-3 rounded-lg border border-border/50 bg-card p-4 transition-colors duration-200 hover:border-primary/30">
            <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <span className="text-base font-medium text-card-foreground sm:text-lg">
              {feature}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
