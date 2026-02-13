import FeatureCard from "@/components/layout/FeatureCard";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Practice English with Confidence
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-text-light leading-relaxed">
          Find the right words for what you feel, sharpen your vocabulary, and
          rehearse presentations with AI-powered feedback.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FeatureCard
          icon="💬"
          title="Vocabulary Coach"
          description="Describe how you feel or what you mean in your own words. Get precise vocabulary suggestions, nuanced synonyms, and example sentences to express yourself better."
          href="/vocabulary"
        />
        <FeatureCard
          icon="🎤"
          title="Presentation Practice"
          description="Paste your presentation script, practice delivering each section, and receive feedback on phrasing, business English, and clarity."
          href="/presentation"
        />
      </div>
    </div>
  );
}
