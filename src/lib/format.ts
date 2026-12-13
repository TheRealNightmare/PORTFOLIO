/** "2026-10-03" → "Oct 2026". Falls back to the raw string if it isn't a date. */
export function formatMonth(date: string): string {
	const d = new Date(date);
	return Number.isNaN(d.getTime())
		? date
		: d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** "2026-10-03" → "3 October 2026". */
export function formatDay(date: string): string {
	const d = new Date(date);
	return Number.isNaN(d.getTime())
		? date
		: d.toLocaleDateString('en-GB', {
				day: 'numeric',
				month: 'long',
				year: 'numeric',
				timeZone: 'UTC'
			});
}
