import { host } from './ui.js';
import type { Project, ProjectDefinition } from './model.js';
import { research } from './state.js';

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
	project.element = host.showProject(project);
	blink(project.element);
}
