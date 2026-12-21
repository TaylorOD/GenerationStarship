import { calculate } from './presentation.js';
// Use the original browser cadences. A throttled tab must not replay missed turns.
export const cadence = {
	combat: 16,
	production: 10,
	sales: 100,
	quotes: 100,
	orders: 1000,
	market: 2500,
	strategy: 100,
	round: 50,
	blink: 30,
	hypnosis: 32,
} as const;
type Task = () => void;
type Stop = () => void;
export interface Clock {
	schedule(task: Task, delay: number, repeat: boolean): Stop;
}
const browserClock: Clock = {
	schedule(task, delay, repeat) {
		if (repeat) {
			const id = setInterval(task, delay);
			return () => clearInterval(id);
		}
		const id = setTimeout(task, delay);
		return () => clearTimeout(id);
	},
};
export class ManualClock implements Clock {
	private time = 0;
	private jobs = new Set<{
		task: Task;
		due: number;
		delay: number;
		repeat: boolean;
	}>();
	schedule(task: Task, delay: number, repeat: boolean) {
		if (!Number.isFinite(delay) || delay <= 0)
			throw new RangeError('Expected a positive delay');
		const job = { task, due: this.time + delay, delay, repeat };
		this.jobs.add(job);
		return () => this.jobs.delete(job);
	}
	advance(ms: number) {
		if (!Number.isFinite(ms) || ms < 0)
			throw new RangeError('Expected a duration');
		const target = this.time + ms;
		for (;;) {
			let next = Infinity;
			for (const job of this.jobs) next = Math.min(next, job.due);
			if (next > target) break;
			this.time = next;
			for (const job of this.jobs) {
				if (job.due !== next) continue;
				if (job.repeat) job.due += job.delay;
				else this.jobs.delete(job);
				job.task();
			}
		}
		this.time = target;
	}
	get pending() {
		return this.jobs.size;
	}
}
let clock: Clock = browserClock;
const running = new Set<Stop>();
export function stopClock() {
	for (const stop of running) stop();
}
export function useClock(next: Clock) {
	stopClock();
	clock = next;
}
function schedule(task: Task, delay: number, repeat: boolean) {
	const cancel = clock.schedule(
		() => {
			if (!repeat) running.delete(stop);
			calculate(task);
		},
		delay,
		repeat,
	);
	const stop = () => {
		cancel();
		running.delete(stop);
	};
	running.add(stop);
	return stop;
}
export function every(task: Task, delay: number) {
	return schedule(task, delay, true);
}
export function later(task: Task, delay: number) {
	return schedule(task, delay, false);
}
