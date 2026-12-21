import { run, business, computer, research, fleet, industry } from './state.js';
import { displayMessage } from './messages.js';
import { formatDuration } from './clock.js';

export function milestoneCheck() {
	if (run.milestoneFlag == 0 && business.funds >= 5) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('AutoClippers available for purchase');
	}

	if (run.milestoneFlag == 1 && Math.ceil(business.clips) >= 500) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('500 clips created in ' + formatDuration(run.ticks));
	}
	if (run.milestoneFlag == 2 && Math.ceil(business.clips) >= 1000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('1,000 clips created in ' + formatDuration(run.ticks));
	}

	if (
		computer.compFlag == 0 &&
		business.unsoldClips < 1 &&
		business.funds < business.wireCost &&
		business.wire < 1
	) {
		computer.compFlag = 1;
		research.projectsFlag = 1;
		displayMessage('Trust-Constrained Self-Modification enabled');
	}

	if (computer.compFlag == 0 && Math.ceil(business.clips) >= 2000) {
		computer.compFlag = 1;
		research.projectsFlag = 1;
		displayMessage('Trust-Constrained Self-Modification enabled');
	}

	if (run.milestoneFlag == 3 && Math.ceil(business.clips) >= 10000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('10,000 clips created in ' + formatDuration(run.ticks));
	}
	if (run.milestoneFlag == 4 && Math.ceil(business.clips) >= 100000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('100,000 clips created in ' + formatDuration(run.ticks));
	}
	if (run.milestoneFlag == 5 && Math.ceil(business.clips) >= 1000000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('1,000,000 clips created in ' + formatDuration(run.ticks));
	}

	if (run.milestoneFlag == 6 && research.project35.flag == 1) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage('Full autonomy attained in ' + formatDuration(run.ticks));
	}

	if (run.milestoneFlag == 7 && Math.ceil(business.clips) >= 1000000000000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Trillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (run.milestoneFlag == 8 && Math.ceil(business.clips) >= 1000000000000000) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Quadrillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (
		run.milestoneFlag == 9 &&
		Math.ceil(business.clips) >= 1000000000000000000
	) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Quintillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (
		run.milestoneFlag == 10 &&
		Math.ceil(business.clips) >= 1000000000000000000000
	) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Sextillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (
		run.milestoneFlag == 11 &&
		Math.ceil(business.clips) >= 1000000000000000000000000
	) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Septillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (
		run.milestoneFlag == 12 &&
		Math.ceil(business.clips) >= 1000000000000000000000000000
	) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'One Octillion Clips Created in ' + formatDuration(run.ticks),
		);
	}

	if (run.milestoneFlag == 13 && fleet.spaceFlag == 1) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'Terrestrial resources fully utilized in ' + formatDuration(run.ticks),
		);
	}

	if (run.milestoneFlag == 14 && business.clips >= industry.totalMatter) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'Universal Paperclips achieved in ' + formatDuration(run.ticks),
		);
	}

	if (
		run.milestoneFlag == 14 &&
		industry.foundMatter >= industry.totalMatter &&
		industry.availableMatter < 1 &&
		business.wire < 1
	) {
		run.milestoneFlag = run.milestoneFlag + 1;
		displayMessage(
			'Universal Paperclips achieved in ' + formatDuration(run.ticks),
		);
	}
}
