import { ContentCard, FeatureGrid, ProseBlock, PublicPageShell } from '@/components/layout/public-page-shell';

export default function AboutPage() {
  return (
    <PublicPageShell
      eyebrow="Company"
      title="InvestCore makes investing easier to understand."
      description="We bring together clear explanations, market context, and practical learning frameworks to help people approach investing with greater understanding."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <ContentCard>
          <ProseBlock>
            <h2>Our Mission</h2>
            <p>
              InvestCore helps people build financial knowledge and understand the choices involved in investing. Our focus is education, context, and thoughtful decision-making rather than hype or promises of returns.
            </p>
            <h2>How We Work</h2>
            <p>
              InvestCore is an educational platform, not a broker, investment adviser, or trading service. We do not execute trades or provide individualized financial advice. Investment decisions remain the responsibility of each investor.
            </p>
          </ProseBlock>
        </ContentCard>
        <div className="rounded-2xl bg-hero p-6 text-white shadow-elegant">
          <p className="text-sm uppercase tracking-wide text-white/70">Our focus</p>
          <p className="mt-6 text-4xl font-bold">Core</p>
          <p className="text-white/75">investment concepts explored</p>
          <p className="mt-6 text-4xl font-bold">Always</p>
          <p className="text-white/75">learning at your own pace</p>
        </div>
      </div>
      <div className="mt-8">
        <FeatureGrid
          items={[
            { title: 'Clarity first', body: 'Every guide is designed to explain concepts clearly, surface important risks, and avoid exaggerated promises.' },
            { title: 'Secure by default', body: 'We aim to present information responsibly and make the risks and limits of investing clear.' },
            { title: 'Built for operators', body: 'Market education, practical research habits, and long-term thinking belong in one coherent learning experience.' },
          ]}
        />
      </div>
    </PublicPageShell>
  );
}
