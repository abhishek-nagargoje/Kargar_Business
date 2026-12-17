import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { comparableTotal, dailyCoverageHours, formatHours, parseAmount, parseTime, weeklyCoverageHours } from '../src/features/resources/worksheetMath.ts';

describe('worksheet math', () => {
  it('parses times', () => {
    assert.equal(parseTime('08:30'), 510);
    assert.equal(parseTime('24:00'), null);
    assert.equal(parseTime(''), null);
  });

  it('computes daily coverage, including overnight and round-the-clock posts', () => {
    assert.equal(dailyCoverageHours('08:00', '18:00'), 10);
    assert.equal(dailyCoverageHours('20:00', '08:00'), 12);
    assert.equal(dailyCoverageHours('00:00', '00:00'), 24);
    assert.equal(dailyCoverageHours('xx', '08:00'), null);
  });

  it('computes weekly coverage for the worked example', () => {
    const gate = weeklyCoverageHours({ start: '00:00', end: '00:00', days: 7, overlapMinutes: 45 });
    const bay = weeklyCoverageHours({ start: '08:00', end: '18:00', days: 6, overlapMinutes: 0 });
    assert.equal(gate, 173.25);
    assert.equal(bay, 60);
    assert.equal(formatHours((gate ?? 0) + (bay ?? 0)), '233.25');
    assert.equal(weeklyCoverageHours({ start: '08:00', end: '18:00', days: 8, overlapMinutes: 0 }), null);
    assert.equal(weeklyCoverageHours({ start: '08:00', end: '18:00', days: 5, overlapMinutes: -10 }), 50);
  });

  it('makes quoted totals comparable', () => {
    assert.equal(parseAmount('1,20,000'), 120000);
    assert.equal(parseAmount('₹ 5000'), 5000);
    assert.equal(parseAmount('-1'), null);
    assert.equal(comparableTotal('100000', '8000'), 108000);
    assert.equal(comparableTotal('100000', ''), 100000);
    assert.equal(comparableTotal('', '8000'), null);
    assert.equal(comparableTotal('100000', '12k'), null);
  });
});
