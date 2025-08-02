import { containerVariants, itemVariants } from "@/lib/animation-variants";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const features = [
  "Speak AI's Language Fluently — Partner with AI as your unlimited development team; you provide the vision, AI handles the heavy lifting",
  "Own Your Business Completely — Never be trapped by platform limitations again; your code, your data, your rules, your unlimited potential",
  "Turn Ideas Into Reality in Hours — Bridge the gap between business vision and technical execution; think it, build it, own it",
  "Gain Strategic Independence — Make competitors irrelevant by moving at the speed of thought instead of the speed of developers",
  "Build Unlimited Competitive Moats — Create custom solutions that can't be replicated on cookie-cutter platforms; your unique advantage",
  "Command Technology Instead of Being Commanded — Join the 1% of entrepreneurs who understand enough code to never be limited by what others say is possible",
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
          🚀 The Business Superpowers You&apos;ll Unlock:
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
