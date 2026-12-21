import { calculate } from './presentation.js';
import type { Project } from './model.js';
export function control(label: string, activate: () => void) {
	const button = document.createElement('button');
	button.type = 'button';
	button.textContent = label;
	button.addEventListener('click', activate);
	return button;
}
export function icon(path: string) {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('aria-hidden', 'true');
	const shape = document.createElementNS(svg.namespaceURI, 'path');
	shape.setAttribute('d', path);
	svg.append(shape);
	return svg;
}
export function projectCard(project: Project) {
	const button = control('', () => calculate(() => project.effect()));
	button.id = project.id;
	button.className = 'projectButton';
	const title = document.createElement('span');
	title.style.fontWeight = 'bold';
	title.textContent = project.title;
	button.append(
		title,
		project.priceTag,
		document.createElement('div'),
		project.description,
	);
	return button;
}
