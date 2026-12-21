import { catalog, type Entry } from './catalog.js';
import { computer } from './state.js';
import { host } from './ui.js';
import type { Project, ProjectDefinition } from './model.js';
import { research } from './state.js';

import { blink } from './messages.js';

type Rules = Pick<ProjectDefinition, 'trigger' | 'effect'> &
	Partial<Pick<ProjectDefinition, 'priceTag' | 'cost' | 'title'>>;
export function registerProject(key: keyof typeof catalog, rules: Rules) {
	const entry: Entry = catalog[key];
	const payment = entry.payment;
	const cost =
		rules.cost ??
		(() => {
			if (!payment) throw Error('Missing price for ' + key);
			return computer[payment.resource] >= payment.amount;
		});
	const project: Project = {
		uses: 1,
		flag: 0,
		element: null,
		id: entry.id,
		title: rules.title ?? entry.title,
		description: entry.description,
		priceTag: rules.priceTag ?? entry.priceTag,
		trigger: rules.trigger,
		cost,
		effect() {
			if (entry.complete) project.flag = 1;
			if (payment) {
				const account =
					payment.resource === 'operations' ? 'standardOps' : 'creativity';
				computer[account] -= payment.amount;
			}
			rules.effect();
			if (entry.complete) removeProject(project);
		},
	};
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
