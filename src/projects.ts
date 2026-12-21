import type { Project, ProjectDefinition } from './model.js';
import { research } from './state.js';
import { ui } from './ui.js';
import { blink } from './messages.js';

export function registerProject(definition: ProjectDefinition) {
	const project = { uses: 1, flag: 0, element: null, ...definition };
	research.projects.push(project);
	return project;
}

export function removeProject(project: Project) {
	project.element?.remove();
	const index = research.activeProjects.indexOf(project);
	if (index !== -1) research.activeProjects.splice(index, 1);
}

export function manageProjects() {
	for (const project of research.projects) {
		if (project.trigger() && project.uses > 0) {
			displayProject(project);
			project.uses--;
			research.activeProjects.push(project);
		}
	}
	for (const project of research.activeProjects)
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
