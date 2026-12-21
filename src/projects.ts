import type { Project, ProjectDefinition } from './model.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { blink } from './messages.js';

export function registerProject(definition: ProjectDefinition) {
	const project = { uses: 1, flag: 0, element: null, ...definition };
	state.projects.push(project);
	return project;
}

export function removeProject(project: Project) {
	project.element?.remove();
	const index = state.activeProjects.indexOf(project);
	if (index !== -1) state.activeProjects.splice(index, 1);
}

export function manageProjects() {
	for (const project of state.projects) {
		if (project.trigger() && project.uses > 0) {
			displayProject(project);
			project.uses--;
			state.activeProjects.push(project);
		}
	}
	for (const project of state.activeProjects)
		project.element!.disabled = !project.cost();
}

export function displayProject(project: Project) {
	const button = document.createElement('button');
	project.element = button;
	button.id = project.id;
	button.className = 'projectButton';
	button.addEventListener('click', () => project.effect());
	const title = document.createElement('span');
	title.style.fontWeight = 'bold';
	title.textContent = String(project.title);
	button.append(
		title,
		project.priceTag,
		document.createElement('div'),
		project.description,
	);
	ui.projectListTop.append(button);
	blink(button);
}
