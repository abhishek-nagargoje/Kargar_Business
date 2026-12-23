import { useId, useState, type ChangeEvent } from 'react';
import { Printer, Trash2 } from 'lucide-react';
import { comparableTotal, parseAmount } from '../worksheetMath';

const QUOTES = ['Quote A', 'Quote B', 'Quote C'] as const;

/** Rows of the comparison. Text rows record what each quote says; amounts feed the totals. */
const ROWS = [
  { key: 'provider', label: 'Company', hint: 'Name on the quotation' },
  { key: 'coverage', label: 'Coverage hours and shifts', hint: 'For example, 8 am to 6 pm, Monday to Saturday' },
  { key: 'staff', label: 'Staff on site per shift', hint: 'Roles and numbers' },
  { key: 'supervision', label: 'Supervision', hint: 'On-site supervisor, visiting, or none' },
  { key: 'leave', label: 'Leave and absence cover', hint: 'Who covers, and is it in the price?' },
  { key: 'consumables', label: 'Consumables', hint: 'Included, excluded or not stated' },
  { key: 'equipment', label: 'Equipment and machines', hint: 'Included, excluded or not stated' },
  { key: 'exclusions', label: 'Exclusions', hint: 'Anything the quote leaves out' },
  { key: 'tax', label: 'Tax, as quoted', hint: 'For example, GST shown separately or included' },
  { key: 'total', label: 'Monthly total, as quoted (₹)', hint: 'The figure on the quotation' },
  { key: 'added', label: 'Your estimate for excluded items (₹)', hint: 'For example, consumables you would buy yourself' },
] as const;

type RowKey = (typeof ROWS)[number]['key'];
type Sheet = Record<RowKey, string>[];

const emptySheet = (): Sheet => QUOTES.map(() => Object.fromEntries(ROWS.map((r) => [r.key, ''])) as Record<RowKey, string>);

const INPUT = 'block w-full min-w-[9rem] rounded-lg border border-slate-500 bg-white px-3 py-2 text-sm text-navy-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600';
const BUTTON = 'inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 font-semibold text-navy-900 hover:border-orange-400 hover:text-orange-700 focus-ring';
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/**
 * Printable housekeeping quotation comparison. Nothing typed is stored or sent. The comparable
 * total adds the buyer's own estimate for what a quote excludes, so offers are compared on the
 * same scope; no market rates are built in.
 */
export function HousekeepingQuoteSheet() {
  const idPrefix = useId();
  const [sheet, setSheet] = useState<Sheet>(emptySheet);
  /** Announced when an amount field loses focus, so totals are not read out on every keystroke. */
  const [announcement, setAnnouncement] = useState('');

  const update = (quote: number, key: RowKey, value: string) => {
    setSheet((current) => current.map((q, i) => (i === quote ? { ...q, [key]: value } : q)));
  };
  const totals = sheet.map((q) => comparableTotal(q.total, q.added));

  return (
    <div className="kb-worksheet">
      <form onSubmit={(e) => { e.preventDefault(); }} aria-label="Housekeeping quotation comparison sheet">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white focus-ring" tabIndex={0} role="region" aria-labelledby={`${idPrefix}-caption`}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption id={`${idPrefix}-caption`} className="sr-only">Housekeeping quotation comparison: one column per quote</caption>
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">What to compare</th>
                {QUOTES.map((q) => <th key={q} scope="col" className="px-4 py-3 font-semibold">{q}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ROWS.map((row) => (
                <tr key={row.key} className="align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-navy-900">
                    {row.label}
                    <span id={`${idPrefix}-${row.key}-hint`} className="block text-xs font-normal text-slate-500">{row.hint}</span>
                  </th>
                  {QUOTES.map((quote, i) => {
                    const amount = row.key === 'total' || row.key === 'added';
                    const value = sheet[i]?.[row.key] ?? '';
                    const invalid = amount && value.trim() !== '' && parseAmount(value) === null;
                    const errorId = `${idPrefix}-${row.key}-${i}-error`;
                    const field = {
                      'aria-label': `${row.label}, ${quote}`,
                      'aria-describedby': `${idPrefix}-${row.key}-hint${invalid ? ` ${errorId}` : ''}`,
                      className: `${INPUT} [field-sizing:content]`,
                      value,
                      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { update(i, row.key, e.target.value); },
                    };
                    return (
                      <td key={quote} className="px-4 py-3">
                        {amount ? (
                          <input
                            {...field}
                            inputMode="numeric"
                            maxLength={14}
                            aria-invalid={invalid || undefined}
                            onBlur={() => { setAnnouncement(invalid ? `${quote}: enter numbers only` : totals[i] === null ? '' : `${quote} comparable monthly total ${inr.format(totals[i] ?? 0)}`); }}
                          />
                        ) : (
                          // Two lines that grow, so longer answers are not cut off on paper.
                          <textarea {...field} rows={2} maxLength={120} />
                        )}
                        {invalid && <span id={errorId} className="mt-1 block text-xs font-semibold text-red-700">Enter numbers only</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-orange-50 align-top">
                <th scope="row" className="px-4 py-3 font-bold text-navy-900">Comparable monthly total</th>
                {QUOTES.map((quote, i) => (
                  <td key={quote} className="px-4 py-3 font-bold text-navy-900">
                    {totals[i] === null ? '—' : inr.format(totals[i] ?? 0)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Comparable monthly total = the quoted total plus your estimate for anything that quote excludes. Enter amounts as quoted; this sheet does not add or remove tax.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <button type="button" className={BUTTON} onClick={() => { window.print(); }}><Printer className="h-4 w-4" aria-hidden="true" /> Print the sheet</button>
          <button type="button" className={BUTTON} onClick={() => { setSheet(emptySheet()); setAnnouncement('Sheet cleared'); }}><Trash2 className="h-4 w-4" aria-hidden="true" /> Clear the sheet</button>
        </div>
        <p role="status" className="sr-only">{announcement}</p>
      </form>
    </div>
  );
}
