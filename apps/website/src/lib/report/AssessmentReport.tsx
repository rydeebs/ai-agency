import { Document, Image, Link, Page, Path, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import { bookingUrl } from "@/lib/lead-tools/calculators";
import type { ResultBarChart } from "@/lib/lead-tools/types";
import { BarChart, Gauge, RangeChart, StatusMark } from "./charts";
import type { ReportModel } from "./model";
import type { BuildRecommendation } from "./buildPlan";
import { reportDisclaimer } from "./disclaimer";
import { colors, fonts } from "./theme";

const contactEmail = "team@newrevgen.com";
const contactUrl = "https://newrevgen.com/contact";

const styles = StyleSheet.create({
  page: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.text,
    backgroundColor: colors.white,
    paddingTop: 48,
    paddingBottom: 64,
    paddingHorizontal: 48,
    lineHeight: 1.45,
  },
  coverPage: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.text,
    backgroundColor: colors.white,
    paddingBottom: 64,
    lineHeight: 1.45,
  },
  hero: {
    backgroundColor: colors.dark,
    paddingHorizontal: 48,
    paddingTop: 40,
    paddingBottom: 40,
    position: "relative",
  },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  logo: { width: 148, height: 26.3 },
  heroTag: {
    fontSize: 7.5,
    fontWeight: 700,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: "#B9BBC2",
    borderWidth: 0.8,
    borderColor: "#3A3C42",
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 9,
  },
  eyebrow: {
    fontSize: 8.5,
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: colors.lime,
    marginTop: 44,
  },
  heroTitle: {
    fontFamily: fonts.heading,
    fontWeight: 600,
    fontSize: 36,
    lineHeight: 1,
    color: colors.white,
    marginTop: 12,
    maxWidth: 500,
  },
  heroMeta: { flexDirection: "row", marginTop: 22 },
  heroMetaItem: { marginRight: 28 },
  heroMetaLabel: { fontSize: 7.5, letterSpacing: 1.2, textTransform: "uppercase", color: "#8C8F97" },
  heroMetaValue: { fontSize: 10.5, color: colors.white, marginTop: 2, fontWeight: 500 },
  body: { paddingHorizontal: 48, paddingTop: 28 },
  sectionLabel: {
    fontSize: 8,
    fontWeight: 700,
    letterSpacing: 1.8,
    textTransform: "uppercase",
    color: colors.text,
    marginBottom: 8,
  },
  h2: { fontFamily: fonts.heading, fontWeight: 600, fontSize: 24, lineHeight: 1.05, color: colors.ink, marginBottom: 10 },
  h3: { fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, lineHeight: 1.1, color: colors.ink },
  glanceRow: { flexDirection: "row" },
  heroCard: {
    width: 200,
    backgroundColor: colors.dark,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginRight: 18,
    justifyContent: "center",
  },
  previewLabel: {
    fontSize: 8,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: colors.lime,
    textAlign: "center",
  },
  previewValue: {
    fontFamily: fonts.heading,
    fontWeight: 700,
    fontSize: 26,
    lineHeight: 1.05,
    color: colors.white,
    textAlign: "center",
    marginTop: 8,
  },
  previewContext: { fontSize: 9, color: "#C8CAD0", textAlign: "center", marginTop: 6 },
  glanceText: { flex: 1 },
  summary: { fontSize: 10.5, lineHeight: 1.5, color: colors.text },
  metricGrid: { flexDirection: "row", flexWrap: "wrap", marginTop: 12, marginHorizontal: -4 },
  metric: { width: "50%", paddingHorizontal: 4, marginBottom: 8 },
  metricInner: { backgroundColor: colors.panel, borderRadius: 8, padding: 10, minHeight: 74 },
  metricLabel: { fontSize: 7, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: colors.text, lineHeight: 1.3 },
  metricValue: { fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, lineHeight: 1.2, color: colors.ink, marginTop: 4 },
  metricDetail: { fontSize: 7.5, color: colors.textMuted, marginTop: 2, lineHeight: 1.3 },
  firstMove: {
    marginTop: 18,
    backgroundColor: colors.lime,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
  },
  firstMoveIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.dark,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  firstMoveLabel: { fontSize: 7.5, fontWeight: 700, letterSpacing: 1.4, textTransform: "uppercase", color: colors.dark },
  firstMoveText: { fontSize: 10.5, lineHeight: 1.45, color: colors.dark, marginTop: 3, fontWeight: 500 },
  card: { backgroundColor: colors.panel, borderRadius: 12, padding: 15, marginBottom: 10 },
  cardHeader: { marginBottom: 10 },
  caption: { fontSize: 8.5, color: colors.textMuted, marginTop: 3, lineHeight: 1.35 },
  gaugeRow: { flexDirection: "row", justifyContent: "space-around", backgroundColor: colors.dark, borderRadius: 12, paddingVertical: 18, marginBottom: 14 },
  signalRow: { flexDirection: "row", alignItems: "center", paddingVertical: 6, borderBottomWidth: 0.6, borderBottomColor: colors.line },
  signalLabel: { flex: 1, fontSize: 10, color: colors.ink, marginLeft: 9 },
  signalState: { fontSize: 8, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" },
  finding: { flexDirection: "row", paddingVertical: 8, borderBottomWidth: 0.6, borderBottomColor: colors.line },
  findingIndex: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.dark,
    color: colors.lime,
    fontFamily: fonts.heading,
    fontWeight: 700,
    fontSize: 14,
    textAlign: "center",
    paddingTop: 3,
    marginRight: 12,
  },
  findingTitleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pill: { fontSize: 7, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", color: colors.dark, borderRadius: 8, paddingVertical: 2.5, paddingHorizontal: 7 },
  findingText: { fontSize: 9.5, lineHeight: 1.45, color: colors.text, marginTop: 4 },
  inputRow: { flexDirection: "row", paddingVertical: 3, paddingHorizontal: 10 },
  inputLabel: { flex: 1, fontSize: 8, lineHeight: 1.35, color: colors.text, paddingRight: 12 },
  inputValue: { width: 200, fontSize: 8, lineHeight: 1.35, fontWeight: 700, color: colors.ink, textAlign: "right" },
  cta: { backgroundColor: colors.dark, borderRadius: 14, paddingVertical: 16, paddingHorizontal: 20, marginTop: 4 },
  ctaTitle: { fontFamily: fonts.heading, fontWeight: 600, fontSize: 22, lineHeight: 1.02, color: colors.white, marginTop: 10, maxWidth: 380 },
  ctaText: { fontSize: 9.5, lineHeight: 1.45, color: "#C8CAD0", marginTop: 7, maxWidth: 470 },
  ctaRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  ctaButton: {
    backgroundColor: colors.lime,
    color: colors.dark,
    fontWeight: 700,
    fontSize: 10.5,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 16,
    textDecoration: "none",
  },
  ctaLink: { color: colors.white, fontSize: 9.5, textDecoration: "none", marginLeft: 16 },
  planIntro: { fontSize: 9.5, lineHeight: 1.45, color: colors.text, marginBottom: 10, maxWidth: 480 },
  planCard: { borderWidth: 0.8, borderColor: colors.line, borderRadius: 12, padding: 11, marginBottom: 8 },
  planHead: { flexDirection: "row", alignItems: "center" },
  planTitle: { flex: 1, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, lineHeight: 1.1, color: colors.ink, paddingRight: 8 },
  offerPill: {
    fontSize: 6.5,
    fontWeight: 700,
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: colors.purpleInk,
    backgroundColor: colors.lavenderTint,
    borderRadius: 8,
    paddingVertical: 2.5,
    paddingHorizontal: 7,
  },
  planWhy: { fontSize: 8.3, lineHeight: 1.4, color: colors.text, marginTop: 5 },
  planCols: { flexDirection: "row", marginTop: 7 },
  planDiy: { flex: 1, backgroundColor: colors.panel, borderRadius: 8, padding: 9, marginRight: 7 },
  planBuild: { flex: 1.6, backgroundColor: colors.dark, borderRadius: 8, padding: 9 },
  planColLabel: { fontSize: 6.5, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", color: colors.text },
  planColText: { fontSize: 8.2, lineHeight: 1.4, color: colors.ink, marginTop: 3 },
  planWorksWith: { fontSize: 7.5, lineHeight: 1.35, color: "#9A9CA3", marginTop: 6 },
  stepsRow: { flexDirection: "row", alignItems: "stretch", marginTop: 2, marginHorizontal: -4 },
  step: { flex: 1, paddingHorizontal: 4, flexDirection: "column" },
  stepInner: { backgroundColor: colors.panel, borderRadius: 8, padding: 9, flexGrow: 1 },
  stepIndex: { fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, color: colors.purpleInk },
  stepTitle: { fontSize: 8.5, fontWeight: 700, color: colors.ink, marginTop: 2, lineHeight: 1.3 },
  stepText: { fontSize: 7.5, lineHeight: 1.4, color: colors.text, marginTop: 3 },
  alsoAvailable: { fontSize: 8.3, lineHeight: 1.4, color: colors.text, marginTop: 8 },
  disclaimer: { fontSize: 7.5, lineHeight: 1.4, color: colors.textMuted, marginTop: 10 },
  footerRule: {
    position: "absolute",
    bottom: 40,
    left: 48,
    right: 48,
    height: 0.6,
    backgroundColor: colors.line,
  },
  footerLeft: {
    position: "absolute",
    bottom: 24,
    left: 48,
    right: 150,
    fontSize: 7.5,
    color: colors.textMuted,
  },
  footerRight: {
    position: "absolute",
    bottom: 24,
    right: 48,
    width: 90,
    textAlign: "right",
    fontSize: 7.5,
    color: colors.textMuted,
  },
});

function Footer({ model }: { model: ReportModel }) {
  return (
    <>
      <View style={styles.footerRule} fixed />
      <Text style={styles.footerLeft} fixed>
        {`NewRevGen  ·  ${model.toolTitle}  ·  Prepared for ${model.company}`}
      </Text>
      <Text style={styles.footerRight} fixed>
        newrevgen.com
      </Text>
    </>
  );
}

function PlanCard({ item, index }: { item: BuildRecommendation; index: number }) {
  return (
    <View style={styles.planCard} wrap={false}>
      <View style={styles.planHead}>
        <Text style={[styles.findingIndex, { width: 22, height: 22, borderRadius: 11, fontSize: 12, paddingTop: 2.5, marginRight: 10 }]}>
          {index + 1}
        </Text>
        <Text style={styles.planTitle}>{item.build}</Text>
        <Text style={styles.offerPill}>{item.offer}</Text>
      </View>
      <Text style={styles.planWhy}>{item.why}</Text>
      <View style={styles.planCols}>
        <View style={styles.planDiy}>
          <Text style={styles.planColLabel}>Do this week</Text>
          <Text style={styles.planColText}>{item.doNow}</Text>
        </View>
        <View style={styles.planBuild}>
          <Text style={[styles.planColLabel, { color: colors.lime }]}>What NewRevGen builds</Text>
          <Text style={[styles.planColText, { color: colors.white }]}>{item.weBuild}</Text>
          <Text style={styles.planWorksWith}>Works with: {item.worksWith}</Text>
        </View>
      </View>
    </View>
  );
}

function ChartCard({ chart }: { chart: ResultBarChart }) {
  return (
    <View style={styles.card} wrap={false}>
      <View style={styles.cardHeader}>
        <Text style={styles.h3}>{chart.title}</Text>
        {chart.caption ? <Text style={styles.caption}>{chart.caption}</Text> : null}
      </View>
      <BarChart chart={chart} />
    </View>
  );
}

/** Keeps long result headlines to about two lines so the cover never overflows. */
function headlineSize(headline: string): number {
  if (headline.length > 72) return 28;
  if (headline.length > 48) return 32;
  return 36;
}

function ArrowGlyph({ color, size = 12 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M3 9 L9 3 M4.2 3 L9 3 L9 7.8" stroke={color} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function AssessmentReport({ model, logoSrc }: { model: ReportModel; logoSrc: string | Buffer }) {
  const { result } = model;
  const visuals = result.visuals ?? {};
  const primaryGauge = visuals.gauges?.[0];
  const showGaugeRow = (visuals.gauges?.length ?? 0) > 1;
  const metrics = result.metrics.slice(0, 4);
  const period = result.toolSlug === "estimate-follow-up-gap" ? "one-time, across open estimates" : "per month";

  return (
    <Document
      title={`${model.toolTitle}: ${model.company}`}
      author="NewRevGen"
      subject="Free assessment report"
      creator="NewRevGen"
      producer="NewRevGen"
      language="en-US"
    >
      <Page size="LETTER" style={styles.coverPage}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop */}
            <Image src={logoSrc} style={styles.logo} />
            <Text style={styles.heroTag}>Free assessment report</Text>
          </View>
          <Text style={styles.eyebrow}>{model.eyebrow}</Text>
          <Text style={[styles.heroTitle, { fontSize: headlineSize(result.headline) }]}>{result.headline}</Text>
          <View style={styles.heroMeta}>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaLabel}>Prepared for</Text>
              <Text style={styles.heroMetaValue}>{model.company}</Text>
            </View>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaLabel}>Date</Text>
              <Text style={styles.heroMetaValue}>{model.preparedOn}</Text>
            </View>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaLabel}>Assessment</Text>
              <Text style={styles.heroMetaValue}>{model.toolTitle}</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.sectionLabel}>At a glance</Text>
          <View style={styles.glanceRow}>
            <View style={styles.heroCard}>
              {primaryGauge ? (
                <Gauge gauge={primaryGauge} />
              ) : (
                <View>
                  <Text style={styles.previewLabel}>{result.preview.label}</Text>
                  <Text style={styles.previewValue}>{result.preview.value}</Text>
                  <Text style={styles.previewContext}>{result.preview.context}</Text>
                </View>
              )}
            </View>
            <View style={styles.glanceText}>
              <Text style={styles.summary}>{result.summary}</Text>
              <View style={styles.metricGrid}>
                {metrics.map((metric) => (
                  <View key={metric.label} style={styles.metric}>
                    <View style={styles.metricInner}>
                      <Text style={styles.metricLabel}>{metric.label}</Text>
                      <Text style={styles.metricValue}>{metric.value}</Text>
                      {metric.detail ? <Text style={styles.metricDetail}>{metric.detail}</Text> : null}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.firstMove} wrap={false}>
            <View style={styles.firstMoveIcon}>
              <ArrowGlyph color={colors.lime} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.firstMoveLabel}>Recommended first workflow</Text>
              <Text style={styles.firstMoveText}>{result.nextAction}</Text>
            </View>
          </View>
        </View>
        <Footer model={model} />
      </Page>

      <Page size="LETTER" style={styles.page}>
        <Text style={styles.sectionLabel}>Your results in detail</Text>
        <Text style={styles.h2}>Where the numbers point</Text>

        {showGaugeRow ? (
          <View style={styles.gaugeRow} wrap={false}>
            {visuals.gauges?.map((gauge) => <Gauge key={gauge.label} gauge={gauge} size={150} />)}
          </View>
        ) : null}

        {visuals.range ? (
          <View style={styles.card} wrap={false}>
            <View style={styles.cardHeader}>
              <Text style={styles.h3}>{visuals.range.title}</Text>
              {visuals.range.caption ? <Text style={styles.caption}>{visuals.range.caption}</Text> : null}
            </View>
            <RangeChart range={visuals.range} period={period} />
          </View>
        ) : null}

        {visuals.barCharts?.map((chart) => <ChartCard key={chart.title} chart={chart} />)}

        {visuals.signals ? (
          <View style={styles.card} wrap={false}>
            <View style={styles.cardHeader}>
              <Text style={styles.h3}>Signals checked on your page</Text>
              <Text style={styles.caption}>Detected from the page&apos;s public HTML. Some tools load later and may not be visible to this check.</Text>
            </View>
            {visuals.signals.map((signal) => (
              <View key={signal.label} style={styles.signalRow}>
                <StatusMark passed={signal.passed} />
                <Text style={styles.signalLabel}>{signal.label}</Text>
                <Text style={[styles.signalState, { color: signal.passed ? colors.ink : colors.purpleInk }]}>
                  {signal.passed ? "Detected" : "Not detected"}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={{ marginTop: 6 }}>
          <Text style={styles.sectionLabel}>Top findings</Text>
          <Text style={styles.h2}>What deserves attention</Text>
          {result.findings.map((finding, index) => {
            const passed = finding.status === "pass";
            return (
              <View key={finding.title} style={styles.finding} wrap={false}>
                <Text style={styles.findingIndex}>{index + 1}</Text>
                <View style={{ flex: 1 }}>
                  <View style={styles.findingTitleRow}>
                    <Text style={styles.h3}>{finding.title}</Text>
                    <Text style={[styles.pill, { backgroundColor: passed ? colors.lime : colors.lavenderTint }]}>
                      {passed ? "Looks solid" : "Needs attention"}
                    </Text>
                  </View>
                  <Text style={styles.findingText}>{finding.description}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ marginTop: 18 }} wrap={false}>
          <Text style={styles.sectionLabel}>Your build plan</Text>
          <Text style={styles.h2}>How to close these gaps</Text>
          <Text style={styles.planIntro}>{model.buildPlan.intro}</Text>
          {model.buildPlan.recommendations.slice(0, 1).map((item) => (
            <PlanCard key={item.build} item={item} index={0} />
          ))}
        </View>
        {model.buildPlan.recommendations.slice(1).map((item, offset) => (
          <PlanCard key={item.build} item={item} index={offset + 1} />
        ))}

        <View style={{ marginTop: 12 }} wrap={false}>
          <Text style={styles.sectionLabel}>Working with NewRevGen</Text>
          <View style={styles.stepsRow}>
            {model.buildPlan.steps.map((step, index) => (
              <View key={step.title} style={styles.step}>
                <View style={styles.stepInner}>
                  <Text style={styles.stepIndex}>{`0${index + 1}`}</Text>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepText}>{step.text}</Text>
                </View>
              </View>
            ))}
          </View>
          <Text style={styles.alsoAvailable}>{model.buildPlan.alsoAvailable}</Text>
        </View>

        <View style={{ marginTop: 12 }} wrap={false}>
          <View style={styles.cta}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt prop */}
            <Image src={logoSrc} style={{ width: 110, height: 19.5 }} />
            <Text style={styles.ctaTitle}>Want us to build the first one?</Text>
            <Text style={styles.ctaText}>
              Book a walkthrough and we will go through this plan with you, check the assumptions against your real
              numbers, and tell you plainly which build is worth doing first, or whether you can handle it yourself.
            </Text>
            <View style={styles.ctaRow}>
              <Link src={bookingUrl} style={styles.ctaButton}>
                Book a walkthrough
              </Link>
              <Link src={`mailto:${contactEmail}`} style={styles.ctaLink}>
                {contactEmail}
              </Link>
              <Link src={contactUrl} style={styles.ctaLink}>
                newrevgen.com/contact
              </Link>
            </View>
          </View>
        </View>

        {model.inputs.length > 0 ? (
          <View style={{ marginTop: 14 }}>
            <View wrap={false}>
              <Text style={styles.sectionLabel}>What you told us</Text>
              <Text style={[styles.h3, { marginBottom: 6 }]}>Your inputs</Text>
            </View>
            {model.inputs.map((input, index) => (
              <View
                key={input.label}
                style={[styles.inputRow, { backgroundColor: index % 2 === 0 ? colors.panel : colors.white }]}
                wrap={false}
              >
                <Text style={styles.inputLabel}>{input.label}</Text>
                <Text style={styles.inputValue}>{input.value}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <Text style={styles.disclaimer} wrap={false}>
          {result.disclaimer} {reportDisclaimer}
        </Text>
        <Footer model={model} />
      </Page>
    </Document>
  );
}
