"use client";

import Features from "@/components/features";
import Footer from "@/components/footer";
import Form from "@/components/form";
import Hero from "@/components/hero";
import PainPoints from "@/components/pain-points";
import Questionnaire from "@/components/questionnaire";
import Particles from "@/components/ui/particles";
import { QuestionnaireData } from "@/types/questionnaire";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState<boolean>(false);
  const [questionnaireData, setQuestionnaireData] =
    useState<QuestionnaireData | null>(null);
  const router = useRouter();

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInitialSubmit = async () => {
    if (!name || !email) {
      toast.error("Please fill in all fields 😠");
      return;
    }

    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address 😠");
      return;
    }

    setLoading(true);

    const promise = new Promise(async (resolve, reject) => {
      try {
        // If email sending is successful, proceed to insert into Notion
        const notionResponse = await fetch("/api/notion", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email }),
        });

        if (!notionResponse.ok) {
          if (notionResponse.status === 429) {
            reject("Rate limited");
          } else {
            reject("Notion insertion failed");
          }
        } else {
          resolve({ name });
        }
      } catch (error) {
        reject(error);
      }
    });

    toast.promise(promise, {
      loading: "Getting you on the waitlist... 🚀",
      success: (data) => {
        setShowQuestionnaire(true);
        return "Great! Now let's learn more about you 🎉";
      },
      error: (error) => {
        if (error === "Rate limited") {
          return "You're doing that too much. Please try again later";
        } else if (error === "Notion insertion failed") {
          return "Failed to save your details. Please try again 😢.";
        }
        return "An error occurred. Please try again 😢.";
      },
    });

    promise.finally(() => {
      setLoading(false);
    });
  };

  const handleQuestionnaireComplete = async (data: QuestionnaireData) => {
    setQuestionnaireData(data);

    // Save questionnaire data to Notion with loading state
    const promise = new Promise(async (resolve, reject) => {
      try {
        const response = await fetch("/api/notion", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            questionnaire: data,
            isUpdate: true,
          }),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          resolve(result);
        } else {
          reject(result.error || "Failed to save questionnaire");
        }
      } catch (error) {
        reject(error);
      }
    });

    toast.promise(promise, {
      loading: "Saving your responses... 💾",
      success: () => {
        // Redirect to success page after a short delay
        setTimeout(() => {
          router.push("/success");
        }, 1500);
        return "Thank you! We'll be in touch soon 🚀";
      },
      error: (error) => {
        console.error("Error saving questionnaire:", error);
        return "Oops! Something went wrong. Please try again 😢";
      },
    });
  };

  if (showQuestionnaire) {
    return (
      <main className="flex min-h-screen flex-col items-center overflow-x-clip pt-12 md:pt-24">
        <section className="flex w-full max-w-4xl flex-col items-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center">
            <h2 className="mb-2 text-3xl font-bold text-foreground">
              Help us customize your strategic coding blueprint for your specific business situation
            </h2>
            <p className="text-lg text-muted-foreground">
              6 quick questions to tailor your 'just enough code' roadmap to your exact industry and goals
            </p>
          </motion.div>

          <Questionnaire onComplete={handleQuestionnaireComplete} />
        </section>

        <Footer />

        <Particles
          quantityDesktop={200}
          quantityMobile={50}
          ease={80}
          color={"#ff6b35"}
          refresh
        />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center overflow-x-clip pt-12 md:pt-24">
      <section className="flex flex-col items-center space-y-16 px-4 sm:px-6 lg:px-8">
        <Hero
          name={name}
          email={email}
          handleNameChange={handleNameChange}
          handleEmailChange={handleEmailChange}
          handleSubmit={handleInitialSubmit}
          loading={loading}
        />

        <PainPoints />

        <Features />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            🚀 Ready to Gain Business Superpowers Through Strategic Code?
          </h2>
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
            Join 2,500+ entrepreneurs who escaped platform dependency. Get early access to the system that turns 'just enough code' into unlimited business potential.
          </p>
        </motion.div>

        <Form
          name={name}
          email={email}
          handleNameChange={handleNameChange}
          handleEmailChange={handleEmailChange}
          handleSubmit={handleInitialSubmit}
          loading={loading}
        />
      </section>

      <Footer />

      <Particles
        quantityDesktop={300}
        quantityMobile={80}
        ease={80}
        color={"#ff6b35"}
        refresh
      />
    </main>
  );
}
