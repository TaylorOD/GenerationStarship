// Coalesce writes during one simulation callback. Reads during the callback
// must still see the newest requested value, including visibility changes.
type Paint = () => void;
let frame: Set<Paint> | undefined;
export function calculate(task: () => void) {
	if (frame) return task();
	const pending = new Set<Paint>();
	frame = pending;
	try {
		task();
	} finally {
		frame = undefined;
		for (const paint of pending) paint();
	}
}
export function property<T>(read: () => T, write: (value: T) => void) {
	let requested: T;
	let pending = false;
	function paint() {
		pending = false;
		if (read() !== requested) write(requested);
	}
	return {
		get: () => (pending ? requested : read()),
		set(value: T) {
			if (pending && requested === value) return;
			requested = value;
			if (frame) {
				pending = true;
				frame.add(paint);
			} else paint();
		},
	};
}
