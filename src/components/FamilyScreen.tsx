import { useMemo, useState } from 'react';
import { ChevronDown, Edit3, Flag, Plus, Share2, Trash2 } from 'lucide-react';
import {
  computeNumerology,
  computePlayfulPair,
  getDaysUntilBirthday,
  LOSHU_GRID_ORDER,
  parseYMD,
} from '../lib/numerology';
import { formatShortDate } from '../lib/panchang';
import type { ShareCardPayload } from '../lib/shareCard';
import type { AppState, FamilyMember } from '../lib/storage';
import { getDict, interpolate } from '../lib/translations';
import {
  KalashIcon,
  ManuscriptCard,
  OmIcon,
  PaisleyDivider,
  ShankhIcon,
  TraditionNote,
} from './HeritageArt';

interface FamilyScreenProps {
  state: AppState;
  onAddMember: () => void;
  onEditMember: (member: FamilyMember) => void;
  onDeleteMember: (id: string) => void;
  onViewChart: (memberId: string) => void;
  onOpenShare: (payload: ShareCardPayload) => void;
  onOpenReport: (contextLabel: string) => void;
}

export function FamilyScreen({
  state,
  onAddMember,
  onEditMember,
  onDeleteMember,
  onViewChart,
  onOpenShare,
  onOpenReport,
}: FamilyScreenProps) {
  const dict = getDict(state.lang);
  const hi = state.lang === 'hi';
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showPairWorking, setShowPairWorking] = useState(false);

  const allPeople = useMemo(() => {
    const list: { id: string; label: string; name: string; dob: string }[] = [];
    if (state.profile) {
      list.push({
        id: 'self',
        label: `${state.profile.name} (${dict.pairSelfLabel})`,
        name: state.profile.name,
        dob: state.profile.dob,
      });
    }
    state.family.forEach((m) => {
      list.push({ id: m.id, label: m.name, name: m.name, dob: m.dob });
    });
    return list;
  }, [state.profile, state.family, dict.pairSelfLabel]);

  const [pairAId, setPairAId] = useState<string>('self');
  const [pairBId, setPairBId] = useState<string>('');

  const resolvedPairA = allPeople.find((p) => p.id === pairAId) ?? allPeople[0] ?? null;
  const resolvedPairB =
    allPeople.find((p) => p.id === pairBId && p.id !== resolvedPairA?.id) ??
    allPeople.find((p) => p.id !== resolvedPairA?.id) ??
    null;

  const pairResult = useMemo(() => {
    if (!resolvedPairA || !resolvedPairB) return null;
    return computePlayfulPair(
      { name: resolvedPairA.name, dob: resolvedPairA.dob },
      { name: resolvedPairB.name, dob: resolvedPairB.dob },
      state.lang
    );
  }, [resolvedPairA, resolvedPairB, state.lang]);

  const upcomingBirthdays = useMemo(() => {
    const today = new Date();
    return state.family
      .map((member) => ({
        member,
        bday: getDaysUntilBirthday(member.dob, today),
      }))
      .filter((x) => x.bday !== null)
      .sort((a, b) => (a.bday?.diffDays ?? 999) - (b.bday?.diffDays ?? 999));
  }, [state.family]);

  const formatDob = (dob: string) => {
    const parsed = parseYMD(dob);
    return parsed ? formatShortDate(new Date(parsed.y, parsed.m - 1, parsed.d), state.lang) : dob;
  };

  const handleSharePair = () => {
    if (!resolvedPairA || !resolvedPairB || !pairResult) return;
    onOpenShare({
      kind: 'pair',
      eyebrow: dict.pairViewTitle,
      subtitle: `${pairResult.total}% · ${pairResult.tone}`,
      title: `${pairResult.a.mulank}/${pairResult.a.bhagyank} & ${pairResult.b.mulank}/${pairResult.b.bhagyank}`,
      titleWithName: `${resolvedPairA.name} & ${resolvedPairB.name}`,
      canToggleName: true,
      disclaimerLine: dict.pairFunNotice,
      rows: [
        {
          label: `${dict.mulank} / ${dict.bhagyank}`,
          value: `${pairResult.a.mulank}/${pairResult.a.bhagyank} & ${pairResult.b.mulank}/${pairResult.b.bhagyank}`,
        },
        {
          label: hi ? 'साझा लो शू अंक' : 'Shared Lo Shu digits',
          value: pairResult.sharedDigits.length ? pairResult.sharedDigits.join(', ') : '—',
        },
        {
          label: hi ? 'तालमेल स्कोर' : 'Playful Harmony',
          value: `${pairResult.total}%`,
        },
      ],
      note: pairResult.summary,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
            <OmIcon className="text-sm text-[var(--gold)]" />
            <span>{hi ? 'कुटुम्ब कैलेंडर' : 'Kutumb · Family Circle'}</span>
          </p>
          <h1 className="mt-0.5 text-3xl font-bold sm:text-4xl">{dict.familyTitle}</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{dict.familySubtitle}</p>
        </div>
        <button
          type="button"
          onClick={onAddMember}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)] whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{dict.addMemberBtn}</span>
        </button>
      </div>

      {/* Upcoming Birthdays Section */}
      {upcomingBirthdays.length > 0 && (
        <ManuscriptCard highlighted>
          <div className="flex items-center gap-2">
            <KalashIcon className="h-6 w-6 shrink-0 text-[var(--gold)]" />
            <p className="text-xs font-semibold text-[var(--accent)]">
              {dict.birthdayAlertTitle}
            </p>
          </div>
          <div className="mt-3 grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-3 sm:gap-6 sm:divide-y-0">
            {upcomingBirthdays.slice(0, 3).map(({ member, bday }) => {
              if (!bday) return null;
              const headline =
                bday.diffDays === 0
                  ? interpolate(dict.birthdayToday, { name: member.name })
                  : bday.diffDays === 1
                    ? interpolate(dict.birthdayTomorrow, { name: member.name })
                    : interpolate(dict.birthdayInDays, { name: member.name, n: bday.diffDays });
              return (
                <div key={member.id} className="py-2.5 sm:py-0">
                  <p className="font-display text-lg font-bold text-[var(--text)]">{headline}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
                    {formatShortDate(bday.nextBday, state.lang)} ·{' '}
                    {interpolate(dict.turnsAge, { age: bday.turningAge })} ·{' '}
                    {dict.relations[member.relation]}
                  </p>
                </div>
              );
            })}
          </div>
        </ManuscriptCard>
      )}

      {/* Family Members Grid or Empty State */}
      {state.family.length === 0 ? (
        <ManuscriptCard className="py-10 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--gold)] bg-[var(--gold-soft)]">
            <ShankhIcon className="h-8 w-8 text-[var(--gold)]" />
          </div>
          <h2 className="text-2xl font-bold">{dict.familyEmptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
            {dict.familyEmptyDesc}
          </p>
          <button
            type="button"
            onClick={onAddMember}
            className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{dict.addMemberBtn}</span>
          </button>
        </ManuscriptCard>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {state.family.map((member) => {
            const chart = computeNumerology(member.name, member.dob);
            const isDeleting = pendingDeleteId === member.id;
            return (
              <ManuscriptCard
                key={member.id}
                as="article"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[var(--accent)]">
                        {dict.relations[member.relation]} ·{' '}
                        <span className="tabular-nums text-[var(--text-soft)]">{formatDob(member.dob)}</span>
                      </p>
                      <h2 className="mt-0.5 text-2xl font-bold">{member.name}</h2>
                    </div>

                    {chart && (
                      <div
                        className="grid shrink-0 grid-cols-3 gap-1"
                        aria-label={`Lo Shu grid preview for ${member.name}`}
                      >
                        {LOSHU_GRID_ORDER.map((digit) => {
                          const cnt = chart.loshuCounts[digit];
                          return (
                            <span
                              key={digit}
                              className={`flex h-6 w-7 items-center justify-center rounded text-[11px] font-bold tabular-nums ${
                                cnt > 0
                                  ? 'border border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--text)]'
                                  : 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-soft)]'
                              }`}
                            >
                              {cnt > 0 ? String(digit).repeat(Math.min(3, cnt)) : '·'}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {chart && (
                    <dl className="mt-4 grid grid-cols-4 gap-1 border-y border-[var(--border)] py-3 text-center sm:gap-2">
                      <div>
                        <dt className="text-[11px] text-[var(--text-soft)]">{dict.mulank}</dt>
                        <dd className="font-display mt-0.5 text-xl font-bold text-[var(--primary)] tabular-nums">
                          {chart.mulank}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[var(--text-soft)]">{dict.bhagyank}</dt>
                        <dd className="font-display mt-0.5 text-xl font-bold text-[var(--primary)] tabular-nums">
                          {chart.bhagyank}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[var(--text-soft)]">{dict.nameNum}</dt>
                        <dd className="font-display mt-0.5 text-xl font-bold text-[var(--accent)] tabular-nums">
                          {chart.nameNumber ?? '—'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-[var(--text-soft)]">
                          {dict.personalYear}
                        </dt>
                        <dd className="font-display mt-0.5 text-xl font-bold text-[var(--tulsi)] tabular-nums">
                          {chart.personalYear}
                        </dd>
                      </div>
                    </dl>
                  )}
                </div>

                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onViewChart(member.id)}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-sm font-medium text-[var(--text)] hover:border-[var(--gold)]"
                    >
                      {dict.viewFullChart}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditMember(member)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-[var(--primary)] hover:bg-[var(--primary-soft)]"
                    >
                      <Edit3 className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.editMember}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(member.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-[var(--avoid)] hover:bg-[var(--avoid-bg)]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.deleteMember}</span>
                    </button>
                  </div>

                  {isDeleting && (
                    <div
                      role="alert"
                      className="mt-3 rounded-xl border border-[var(--avoid)] bg-[var(--avoid-bg)] p-3.5"
                    >
                      <p className="text-sm font-semibold text-[var(--text)]">
                        {interpolate(dict.removeConfirmQ, { name: member.name })}
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteMember(member.id);
                            setPendingDeleteId(null);
                          }}
                          className="min-h-[44px] rounded-xl bg-[var(--avoid)] px-4 text-sm font-semibold text-white"
                        >
                          {dict.deleteMember}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="min-h-[44px] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)]"
                        >
                          {dict.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </ManuscriptCard>
            );
          })}
        </div>
      )}

      <PaisleyDivider />

      {/* Playful Pair Compatibility View */}
      <ManuscriptCard>
        <div className="border-b border-[var(--border)] pb-3">
          <p className="text-xs font-semibold text-[var(--gold)]">{dict.pairFunNotice}</p>
          <h2 className="mt-0.5 text-2xl font-bold">{dict.pairViewTitle}</h2>
        </div>

        {allPeople.length < 2 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">{dict.pairNeedTwo}</p>
        ) : (
          <div className="mt-4 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                  {dict.pairSelectA}
                </span>
                <select
                  value={resolvedPairA?.id ?? ''}
                  onChange={(e) => setPairAId(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
                >
                  {allPeople.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                  {dict.pairSelectB}
                </span>
                <select
                  value={resolvedPairB?.id ?? ''}
                  onChange={(e) => setPairBId(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text)] sm:text-sm"
                >
                  {allPeople
                    .filter((p) => p.id !== resolvedPairA?.id)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                </select>
              </label>
            </div>

            {pairResult && resolvedPairA && resolvedPairB && (
              <div className="rounded-xl border border-[var(--gold)] bg-[var(--gold-soft)] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{pairResult.tone}</h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
                      {resolvedPairA.name} ({pairResult.a.mulank}/{pairResult.a.bhagyank}) ·{' '}
                      {resolvedPairB.name} ({pairResult.b.mulank}/{pairResult.b.bhagyank})
                    </p>
                  </div>
                  <div className="font-display flex h-14 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--gold)] bg-[var(--primary)] text-2xl font-bold text-white tabular-nums">
                    {pairResult.total}%
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                  {pairResult.summary}
                </p>

                <div className="mt-3 border-t border-dashed border-[var(--border-strong)] pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPairWorking((v) => !v)}
                    aria-expanded={showPairWorking}
                    className="flex min-h-[44px] w-full items-center justify-between text-xs font-semibold text-[var(--primary)]"
                  >
                    <span>{dict.howCalculated}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        showPairWorking ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {showPairWorking && (
                    <div className="mt-2 space-y-1.5 rounded-xl bg-[var(--surface)] p-3 text-xs text-[var(--text-muted)]">
                      <p className="font-mono text-[var(--text)] tabular-nums">
                        {dict.mulank}: {pairResult.mulankPts}/35 · {dict.bhagyank}:{' '}
                        {pairResult.bhagyankPts}/35 · {hi ? 'लो शू' : 'Lo Shu'}: {pairResult.gridPts}/30
                      </p>
                      <p>{dict.pairWorkingNote}</p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <button
                    type="button"
                    onClick={handleSharePair}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-bright)]"
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.shareCard}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenReport('Family Pair View')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.reportError}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </ManuscriptCard>

      <TraditionNote lang={state.lang} tradition={state.tradition} />
    </div>
  );
}
