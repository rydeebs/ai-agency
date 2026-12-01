import { Circle, Path, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import type { ResultBarChart, ResultGauge, ResultRange } from "@/lib/lead-tools/types";
import { colors, compactCurrency, currency, fonts, scoreTone } from "./theme";

const styles = StyleSheet.create({
  gauge: { alignItems: "center" },
  gaugeReadout: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  gaugeValue: { fontFamily: fonts.heading, fontWeight: 700, color: colors.white, lineHeight: 1.1 },
  gaugeMax: { fontFamily: fonts.body, fontSize: 8.5, color: "#9A9CA3", marginTop: 0 },
  gaugeLabel: {
    fontFamily: fonts.body,
    fontSize: 8,
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: colors.lime,
    marginTop: 8,
    textAlign: "center",
  },
  gaugeBand: { fontFamily: fonts.body, fontSize: 9, color: "#C8CAD0", marginTop: 3, textAlign: "center" },
  barRow: { flexDirection: "row", alignItems: "center", marginBottom: 7 },
  barLabel: { width: 170, fontSize: 9, color: colors.ink, paddingRight: 8 },
  barTrack: { flex: 1, height: 12, backgroundColor: "#E7E7E3", borderRadius: 6, overflow: "hidden" },
  barFill: { height: 12, borderRadius: 6 },
  barValue: { width: 44, textAlign: "right", fontSize: 9, fontWeight: 700, color: colors.ink },
  rangeTrack: { height: 22, backgroundColor: "#E7E7E3", borderRadius: 11, position: "relative" },
  rangeBand: {
    position: "absolute",
    top: 0,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.lime,
    borderWidth: 1.2,
    borderColor: colors.dark,
  },
  rangeMiddle: { position: "absolute", top: -4, width: 2, height: 30, backgroundColor: colors.dark },
  rangeAxis: { flexDirection: "row", justifyContent: "space-between", marginTop: 5 },
  rangeAxisText: { fontSize: 7.5, color: colors.textMuted },
  rangeLegend: { flexDirection: "row", marginTop: 12 },
  rangeLegendItem: { flex: 1, paddingRight: 8 },
  rangeLegendLabel: {
    fontSize: 7.5,
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.text,
  },
  rangeLegendValue: { fontFamily: fonts.heading, fontWeight: 700, fontSize: 20, lineHeight: 1.25, color: colors.ink, marginTop: 1 },
  rangeLegendPeriod: { fontSize: 7.5, color: colors.textMuted, marginTop: 1 },
});

function arcPath(cx: number, cy: number, r: number, fraction: number): string {
  const f = Math.min(1, Math.max(0, fraction));
  const angle = Math.PI * (1 - f);
  const x = cx + r * Math.cos(angle);
  const y = cy - r * Math.sin(angle);
  return `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
}

/** Half-donut score gauge, drawn for a dark card. */
export function Gauge({ gauge, size = 170 }: { gauge: ResultGauge; size?: number }) {
  const stroke = size * 0.085;
  const r = size / 2 - stroke / 2 - 2;
  const cx = size / 2;
  const cy = size / 2;
  const height = size / 2 + 4;
  const fraction = gauge.max > 0 ? gauge.value / gauge.max : 0;
  const health = gauge.lowerIsBetter ? 100 - fraction * 100 : fraction * 100;
  const tone = scoreTone(health);
  return (
    <View style={styles.gauge}>
      <View style={{ width: size, height }}>
        <Svg width={size} height={height} viewBox={`0 0 ${size} ${height}`}>
          <Path d={arcPath(cx, cy, r, 1)} stroke={colors.darkLine} strokeWidth={stroke} fill="none" strokeLinecap="round" />
          {fraction > 0.005 ? (
            <Path d={arcPath(cx, cy, r, fraction)} stroke={tone} strokeWidth={stroke} fill="none" strokeLinecap="round" />
          ) : null}
        </Svg>
        <View style={[styles.gaugeReadout, { top: size * 0.15 }]}>
          <Text style={[styles.gaugeValue, { fontSize: size * 0.26 }]}>{Math.round(gauge.value)}</Text>
          <Text style={styles.gaugeMax}>out of {gauge.max}</Text>
        </View>
      </View>
      <Text style={styles.gaugeLabel}>{gauge.label}</Text>
      {gauge.band ? <Text style={styles.gaugeBand}>{gauge.band}</Text> : null}
      {gauge.lowerIsBetter ? <Text style={styles.gaugeBand}>Lower is better</Text> : null}
    </View>
  );
}

/** Horizontal bars. Score bars are colored by health; count bars step from dark to lime. */
export function BarChart({ chart }: { chart: ResultBarChart }) {
  const lastIndex = chart.bars.length - 1;
  return (
    <View>
      {chart.bars.map((bar, index) => {
        const width = bar.max > 0 ? Math.max(0, Math.min(1, bar.value / bar.max)) : 0;
        const fill =
          chart.scale === "score" ? scoreTone(bar.value) : index === lastIndex ? colors.lime : colors.dark;
        return (
          <View key={bar.label} style={styles.barRow} wrap={false}>
            <Text style={styles.barLabel}>{bar.label}</Text>
            <View style={styles.barTrack}>
              {width > 0 ? (
                <View
                  style={[
                    styles.barFill,
                    { width: `${Math.max(width * 100, 3)}%`, backgroundColor: fill },
                    fill === colors.lime || fill === colors.yellow ? { borderWidth: 0.8, borderColor: "#B9BD9A" } : {},
                  ]}
                />
              ) : null}
            </View>
            <Text style={styles.barValue}>{bar.display}</Text>
          </View>
        );
      })}
    </View>
  );
}

function niceCeiling(value: number): number {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  const step = steps.find((candidate) => candidate * magnitude >= value) ?? 10;
  return step * magnitude;
}

/** Low to high scenario band on a zero-based axis, with an optional middle marker. */
export function RangeChart({ range, period = "per month" }: { range: ResultRange; period?: string }) {
  const axisMax = niceCeiling(Math.max(range.high, 1) * 1.12);
  const left = (range.low / axisMax) * 100;
  const width = Math.max(((range.high - range.low) / axisMax) * 100, 1.5);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => fraction * axisMax);
  const legend = [
    { label: "Low case", value: range.low },
    ...(range.middle !== undefined ? [{ label: "Middle case", value: range.middle }] : []),
    { label: "High case", value: range.high },
  ];
  return (
    <View wrap={false}>
      <View style={styles.rangeTrack}>
        <View style={[styles.rangeBand, { left: `${left}%`, width: `${width}%` }]} />
        {range.middle !== undefined ? (
          <View style={[styles.rangeMiddle, { left: `${(range.middle / axisMax) * 100}%` }]} />
        ) : null}
      </View>
      <View style={styles.rangeAxis}>
        {ticks.map((tick) => (
          <Text key={tick} style={styles.rangeAxisText}>
            {compactCurrency(tick)}
          </Text>
        ))}
      </View>
      <View style={styles.rangeLegend}>
        {legend.map((item) => (
          <View key={item.label} style={styles.rangeLegendItem}>
            <Text style={styles.rangeLegendLabel}>{item.label}</Text>
            <Text style={styles.rangeLegendValue}>{currency(item.value)}</Text>
            <Text style={styles.rangeLegendPeriod}>{period}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/** Small round status mark: lime check for a pass, yellow exclamation for a warning. */
export function StatusMark({ passed, size = 14 }: { passed: boolean; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 14 14">
      <Circle cx={7} cy={7} r={7} fill={passed ? colors.lime : colors.yellow} />
      {passed ? (
        <Path d="M4 7.2 L6.1 9.2 L10 5" stroke={colors.dark} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <Path d="M7 3.6 L7 8 M7 10.2 L7 10.4" stroke={colors.dark} strokeWidth={1.7} fill="none" strokeLinecap="round" />
      )}
    </Svg>
  );
}
