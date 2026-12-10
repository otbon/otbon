import { Text, View } from 'react-native';
import { CheckIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface StepperStep {
  label: string;
  /** 세로일 때 아래 설명 */
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  /** 지금 단계(0부터). steps.length면 모두 완료 */
  currentIndex: number;
  orientation?: 'horizontal' | 'vertical';
  /** 스크린리더 이름. 기본 '진행 단계' */
  label?: string;
}

/** 여러 단계 중 어디쯤인지 보이는 표시. 누를 수 없다. docs/specs/stepper.md */
export function Stepper({ steps, currentIndex, orientation = 'horizontal', label = '진행 단계' }: StepperProps) {
  const { t, text } = useOtbon();
  const st = t.stepper;
  const c = st.color;
  const ind = st.indicator;
  const vertical = orientation === 'vertical';
  const titleLh = st.titleType.lineHeight;

  const indicator = (i: number, state: 'done' | 'current' | 'todo') => (
    <View
      style={{
        width: ind,
        height: ind,
        borderRadius: ind / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: state === 'todo' ? c.indicator : c.indicatorActive,
      }}
    >
      {state === 'done' ? (
        <CheckIcon size={st.check} color={c.indicatorActiveFg} />
      ) : (
        <Text style={[text(st.indicatorType, String(t.fontWeight.semibold)), { color: state === 'todo' ? c.indicatorFg : c.indicatorActiveFg, lineHeight: undefined, fontVariant: ['tabular-nums'] }]}>{i + 1}</Text>
      )}
    </View>
  );

  return (
    <View role="list" aria-label={label} style={{ flexDirection: vertical ? 'column' : 'row' }}>
      {steps.map((step, i) => {
        const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : 'todo';
        const name = `${i + 1}단계 ${step.label}${state === 'done' ? ', 완료' : state === 'current' ? ', 현재 단계' : ''}${vertical && step.description ? `, ${step.description}` : ''}`;
        const last = i === steps.length - 1;
        const connector = { backgroundColor: i < currentIndex ? c.connectorDone : c.connector };
        if (vertical) {
          return (
            <View key={i} role="listitem" aria-label={name} accessible style={{ flexDirection: 'row', gap: t.space.md }}>
              <View style={{ alignItems: 'center' }}>
                {indicator(i, state)}
                {!last && <View style={[{ width: st.connector, flex: 1, marginVertical: t.space.xs }, connector]} />}
              </View>
              <View style={{ flex: 1, gap: t.space['2xs'], paddingTop: Math.max(0, (ind - titleLh) / 2), paddingBottom: last ? 0 : t.space.lg }}>
                <Text style={[text(st.titleType, String(t.fontWeight.semibold)), { color: state === 'todo' ? c.label : c.labelActive }]}>{step.label}</Text>
                {!!step.description && <Text style={[text(st.descriptionType), { color: c.description }]}>{step.description}</Text>}
              </View>
            </View>
          );
        }
        return (
          <View key={i} role="listitem" aria-label={name} accessible style={{ flex: 1, alignItems: 'center', gap: st.gap }}>
            <View style={{ alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' }}>
              {indicator(i, state)}
              {!last && (
                <View
                  style={[
                    { position: 'absolute', height: st.connector, left: '50%', right: '-50%', marginLeft: ind / 2 + t.space.xs, marginRight: ind / 2 + t.space.xs },
                    connector,
                  ]}
                />
              )}
            </View>
            <Text style={[text(st.labelType, String(state === 'current' ? t.fontWeight.semibold : t.fontWeight.medium)), { color: state === 'current' ? c.labelActive : c.label, textAlign: 'center', paddingHorizontal: t.space['2xs'] }]}>
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
