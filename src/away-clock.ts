import { browserClock, ManualClock, type Clock } from './scheduler.js';
import { calculate } from './presentation.js';

type Timer = {
	task: () => void;
	delay: number;
	repeat: boolean;
	due: number;
	cancel: () => void;
};

// Keep the same callbacks, including rounds already scheduled in a tournament.
// Only one clock owns the timers at any given time.
export class AwayClock implements Clock {
	private timers = new Set<Timer>();
	private manual?: ManualClock;
	private now() {
		return this.manual?.now ?? performance.now();
	}
	schedule(task: () => void, delay: number, repeat: boolean) {
		const timer = { task, delay, repeat, due: 0, cancel: () => {} };
		this.timers.add(timer);
		this.arm(timer, delay);
		return () => {
			timer.cancel();
			this.timers.delete(timer);
		};
	}
	private arm(timer: Timer, remaining: number) {
		const { delay, repeat, task } = timer;
		const regular = repeat && remaining === delay;
		timer.due = this.now() + remaining;
		timer.cancel = (this.manual ?? browserClock).schedule(
			() => {
				if (!repeat) this.timers.delete(timer);
				else if (!regular) this.arm(timer, delay);
				else timer.due = this.now() + delay;
				task();
			},
			remaining,
			regular,
		);
	}
	private switchTo(next?: ManualClock) {
		const now = this.now();
		this.manual = next;
		for (const timer of this.timers) {
			timer.cancel();
			this.arm(
				timer,
				Math.max(1, Math.min(timer.delay, Math.round(timer.due - now))),
			);
		}
	}
	pause() {
		if (!this.manual) this.switchTo(new ManualClock());
	}
	advance(ms: number) {
		const clock = this.manual;
		if (!clock) throw new Error('Pause live timers before replay');
		calculate(() => clock.advance(ms));
	}
	resume() {
		if (this.manual) this.switchTo();
	}
}
