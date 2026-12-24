import Link from "next/link";
import Question from "./Question";

export const metadata = {
  title: "Wedding FAQs | Saga of Souls",
  description: "Planning your wedding photography and film, from pre-wedding portraits to family photos and ceremony coverage.",
};

const questions = [
  {
    question: "Do you offer both wedding photography and films?",
    answer: <>
      Yes, we photograph and film weddings. A photograph might catch the look
      on your parents’ faces during the ceremony. A film lets you hear the
      laughter that followed. You can watch a wedding film and browse our
      photographs on the <Link className="text-primary underline underline-offset-4" href="/">home page</Link>.
    </>,
  },
  {
    question: "When should we enquire about our date?",
    answer: "As soon as you have a date and a city in mind. If you’re choosing between a few dates, include each one so we can check availability.",
  },
  {
    question: "What details should we share for a quote?",
    answer: "Send us your dates, venues, approximate guest count and a rough schedule. For each event, let us know whether you’d like photographs, a film or both.",
  },
  {
    question: "Where should we take our pre-wedding photographs?",
    answer: "Think of a place where you already feel at ease together. It might be the street where you first met, your favourite café or the spot by the water where you take your evening walks.",
  },
  {
    question: "What if we feel awkward in front of the camera?",
    answer: "You don’t need to practise poses. We can start with a walk or a conversation and give you a little direction as you settle in.",
  },
  {
    question: "How can we make time for family portraits?",
    answer: "Choose a time when everyone will be in one place. Make a short list of the groups you want photographed and ask someone who knows both families to help gather them.",
  },
  {
    question: "Can we flag moments we especially want captured?",
    answer: "Yes. Tell us about the people and traditions that matter to you, especially anything that won’t appear on the schedule. A heads-up about a surprise performance helps us know where to be.",
  },
  {
    question: "What if our events overlap at different venues?",
    answer: "Share the start and finish times for each location and tell us which moments matter most at each one. That helps us plan for travel and work out where we’ll need separate crews.",
  },
];

export default function FAQPage() {
  return (
    <main className="mx-auto grid w-full max-w-[1440px] items-start px-[min(4.6875vw,67.5px)] pt-[75px] pb-[45px] grid-cols-[minmax(260px,1fr)_minmax(0,747.5px)] max-[801px]:grid-cols-1 max-[801px]:gap-9 max-[801px]:px-6 max-[801px]:pt-12 max-[801px]:pb-10">
      <h1 className="sticky top-[100px] mb-41 text-5xl leading-[1.1] tracking-tight text-primary max-[801px]:static max-[801px]:mb-0 max-[801px]:text-4xl">
        Wedding <br className="max-[801px]:hidden" />FAQs
      </h1>
      <ul className="mt-0.5 border-b border-border">
        {questions.map(({ question, answer }, index) => (
          <Question key={question} title={question} initiallyOpen={index === 0}>
            {answer}
          </Question>
        ))}
      </ul>
    </main>
  );
}
