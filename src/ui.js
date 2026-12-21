export const ui = Object.fromEntries(
	Array.from(document.querySelectorAll('[id]'), (element) => [
		element.id,
		element,
	]),
);
