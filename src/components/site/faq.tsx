import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type Faq = { q: string; a: string };

export function faqJsonLd(items: Faq[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    }),
  };
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="panel px-5">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`q${i}`} className="last:border-0">
          <AccordionTrigger className="py-5 text-left text-base">{f.q}</AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
