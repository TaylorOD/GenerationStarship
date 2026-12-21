// Coalesce writes during one simulation callback. Reads during the callback
// must still see the newest requested value, including visibility changes.
type Paint = () => void;
let frame: Set<Paint> | undefined;
export function present(paint: Paint) {
	if (frame) frame.add(paint);
	else paint();
}
let sampleInputs: () => void = () => {};
export function beforeCalculation(sample: () => void) {
	sampleInputs = sample;
}
export function calculate(task: () => void) {
	if (frame) return task();
	sampleInputs();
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
	let value = read();
	function paint() {
		if (read() !== value) write(value);
	}
	return {
		get: () => value,
		set(next: T) {
			if (next === value) return;
			value = next;
			present(paint);
		},
	};
}
