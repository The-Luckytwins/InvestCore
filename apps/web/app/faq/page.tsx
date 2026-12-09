import { InfoPage } from "@/components/content/info-page";

export default function Page() {
  return (
    <InfoPage
      eyebrow={"FAQ"}
      title={"Frequently Asked Questions"}
      description={
        "Clear answers about InvestCore, investment education, market information, and the risks involved in investing."
      }
      sections={[
        {
          title: "Does InvestCore provide investment advice?",
          body: "No. InvestCore provides general educational information. It does not provide personalized investment, legal, or tax advice, and it does not execute trades.",
        },
        {
          title: "Is investing risk-free?",
          body: "No. Investments can rise or fall in value, and you may lose some or all of the money you invest. Understand the risks before making decisions.",
        },
        {
          title: "Can I expect a particular return?",
          body: "No. InvestCore does not promise or guarantee investment performance or returns. Past performance does not guarantee future results.",
        },
        {
          title: "Where should I start?",
          body: "Start with your goals, time horizon, risk tolerance, and the fundamentals of diversification and asset allocation. Consider qualified professional guidance for personal decisions.",
        },
      ]}
    />
  );
}
