export function testClock() {
	let seed = 1;
	Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
	// A slow browser reload must not count as simulated time away.
	Date.now = () => 20000;
	let now = 0;
	const jobs = new Map();
	let nextId = 0;
	window.setInterval = (fn, ms) => {
		jobs.set(++nextId, { fn, ms, start: now });
		return nextId;
	};
	window.clearInterval = (id) => jobs.delete(id);
	window.setTimeout = (fn, ms) => {
		const id = window.setInterval(() => {
			window.clearInterval(id);
			fn();
		}, ms);
		return id;
	};
	window.clearTimeout = window.clearInterval;
	window.intervals = () => Array.from(jobs.values(), (job) => job.ms);
	window.advance = (ms) => {
		for (const until = now + ms; now < until;) {
			now++;
			for (const { fn, ms, start } of jobs.values())
				if (now > start && (now - start) % ms === 0) fn();
		}
	};
}
