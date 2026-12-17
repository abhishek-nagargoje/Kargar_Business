import { useEffect, useId, useRef, useState } from 'react';
import { Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { formatHours, weeklyCoverageHours } from '../worksheetMath';

interface PostRow {
  id: number;
  post: string;
  start: string;
  end: string;
  days: string;
  duties: string;
  overlap: string;
  backup: string;
  escalation: string;
}

/** The worked example from the guide: one round-the-clock gate and a day-time delivery bay. */
const EXAMPLE: Omit<PostRow, 'id'>[] = [
  { post: 'Main gate', start: '00:00', end: '00:00', days: '7', duties: 'Visitor and vehicle entry, visitor log', overlap: '45', backup: 'Relief guard for weekly offs', escalation: 'Shift supervisor, then site admin' },
  { post: 'Delivery bay', start: '08:00', end: '18:00', days: '6', duties: 'Vehicle and material movement log', overlap: '0', backup: 'Main gate guard during short breaks', escalation: 'Shift supervisor' },
];

const BLANK: Omit<PostRow, 'id'> = { post: '', start: '', end: '', days: '', duties: '', overlap: '', backup: '', escalation: '' };

const INPUT = 'mt-1 block w-full rounded-lg border border-slate-500 bg-white px-3 py-2 text-base text-navy-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600';
const BUTTON = 'inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 font-semibold text-navy-900 hover:border-orange-400 hover:text-orange-700 focus-ring';

function rowHours(row: PostRow): number | null {
  return weeklyCoverageHours({ start: row.start, end: row.end, days: Number(row.days), overlapMinutes: Number(row.overlap || 0) });
}

/**
 * Printable post planning worksheet. Everything stays in the browser: there is no form submit,
 * storage or network request. The prerendered HTML shows the worked example with its totals.
 */
export function SecurityPostPlanSheet() {
  const idPrefix = useId();
  const [nextId, setNextId] = useState(EXAMPLE.length + 1);
  const [rows, setRows] = useState<PostRow[]>(() => EXAMPLE.map((row, i) => ({ ...row, id: i + 1 })));

  // Adding moves focus to the new post's first field; removing returns it to "Add a post", because
  // the clicked Remove button no longer exists.
  const focusNextRef = useRef<string | null>(null);
  useEffect(() => {
    if (!focusNextRef.current) return;
    document.getElementById(focusNextRef.current)?.focus();
    focusNextRef.current = null;
  }, [rows]);

  const update = (id: number, field: keyof Omit<PostRow, 'id'>, value: string) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };
  const addRow = () => {
    focusNextRef.current = `${idPrefix}-${nextId}-post`;
    setRows((current) => [...current, { ...BLANK, id: nextId }]);
    setNextId((n) => n + 1);
  };
  const removeRow = (id: number) => {
    focusNextRef.current = `${idPrefix}-add`;
    setRows((current) => current.filter((row) => row.id !== id));
  };
  const reset = (example: boolean) => {
    const source = example ? EXAMPLE : [BLANK];
    setRows(source.map((row, i) => ({ ...row, id: nextId + i })));
    setNextId((n) => n + source.length);
  };

  const hours = rows.map(rowHours);
  const total = hours.reduce<number>((sum, h) => sum + (h ?? 0), 0);
  const incomplete = hours.filter((h) => h === null).length;

  return (
    <div className="kb-worksheet">
      <form onSubmit={(e) => { e.preventDefault(); }} aria-label="Security guard post planning sheet">
        <div className="grid gap-6 md:grid-cols-2">
          {rows.map((row, index) => {
            const id = `${idPrefix}-${row.id}`;
            return (
              <fieldset key={row.id} className="kb-worksheet-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <legend className="px-1 text-lg font-bold text-navy-900">Post {index + 1}{row.post ? `: ${row.post}` : ''}</legend>
                <div className="grid items-end gap-3 sm:grid-cols-2">
                  <label className="sm:col-span-2 text-sm font-semibold text-slate-700" htmlFor={`${id}-post`}>
                    Post name
                    <input id={`${id}-post`} className={INPUT} value={row.post} maxLength={60} onChange={(e) => { update(row.id, 'post', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-start`}>
                    Manned from
                    <input id={`${id}-start`} type="time" step={900} className={INPUT} value={row.start} onChange={(e) => { update(row.id, 'start', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-end`}>
                    Manned until
                    <input id={`${id}-end`} type="time" step={900} className={INPUT} value={row.end} aria-describedby={`${idPrefix}-time-hint`} onChange={(e) => { update(row.id, 'end', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-days`}>
                    Days per week
                    <input id={`${id}-days`} type="number" inputMode="numeric" min={1} max={7} step={1} className={INPUT} value={row.days} onChange={(e) => { update(row.id, 'days', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-overlap`}>
                    Handover overlap (minutes per day)
                    <input id={`${id}-overlap`} type="number" inputMode="numeric" min={0} max={240} step={5} className={INPUT} value={row.overlap} onChange={(e) => { update(row.id, 'overlap', e.target.value); }} />
                  </label>
                  <label className="sm:col-span-2 text-sm font-semibold text-slate-700" htmlFor={`${id}-duties`}>
                    Duties and what the post records
                    <textarea id={`${id}-duties`} rows={2} className={`${INPUT} [field-sizing:content]`} value={row.duties} maxLength={160} onChange={(e) => { update(row.id, 'duties', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-backup`}>
                    Backup when the guard is away
                    <textarea id={`${id}-backup`} rows={2} className={`${INPUT} [field-sizing:content]`} value={row.backup} maxLength={120} onChange={(e) => { update(row.id, 'backup', e.target.value); }} />
                  </label>
                  <label className="text-sm font-semibold text-slate-700" htmlFor={`${id}-escalation`}>
                    Escalation contact
                    <textarea id={`${id}-escalation`} rows={2} className={`${INPUT} [field-sizing:content]`} value={row.escalation} maxLength={120} onChange={(e) => { update(row.id, 'escalation', e.target.value); }} />
                  </label>
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Coverage: <strong className="text-navy-900">{hours[index] === null ? 'enter times and days (1 to 7)' : `${formatHours(hours[index] ?? 0)} hours a week`}</strong>
                </p>
                {rows.length > 1 && (
                  <button type="button" className={`${BUTTON} mt-3 text-sm print:hidden`} onClick={() => { removeRow(row.id); }}>
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove post {index + 1}
                  </button>
                )}
              </fieldset>
            );
          })}
        </div>
        <p id={`${idPrefix}-time-hint`} className="mt-4 text-sm text-slate-500">
          An end time earlier than the start time runs past midnight. The same start and end time means round the clock.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <button id={`${idPrefix}-add`} type="button" className={BUTTON} onClick={addRow}><Plus className="h-4 w-4" aria-hidden="true" /> Add a post</button>
          <button type="button" className={BUTTON} onClick={() => { window.print(); }}><Printer className="h-4 w-4" aria-hidden="true" /> Print the sheet</button>
          <button type="button" className={BUTTON} onClick={() => { reset(true); }}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Show the example</button>
          <button type="button" className={BUTTON} onClick={() => { reset(false); }}><Trash2 className="h-4 w-4" aria-hidden="true" /> Start a blank sheet</button>
        </div>
      </form>

      <div className="mt-8 rounded-2xl border-l-4 border-orange-600 bg-orange-50 p-5">
        <div role="status" aria-atomic="true">
        <p className="text-lg text-navy-900">
          Total coverage: <strong>{formatHours(total)} hours a week</strong> across {rows.length} {rows.length === 1 ? 'post' : 'posts'}
          {' '}(about {Math.round(total / 8)} eight-hour shifts).
        </p>
        {incomplete > 0 && <p className="mt-1 text-sm text-slate-700">{incomplete} {incomplete === 1 ? 'post is' : 'posts are'} not counted yet: add valid times and days.</p>}
        </div>
        <p className="mt-2 text-sm text-slate-700">
          This is coverage, not a headcount. The number of guards depends on the roster: shift lengths, weekly offs, leave and relief cover, and whether a supervisor is needed. That is worked out in a roster review for your site.
        </p>
      </div>
    </div>
  );
}
