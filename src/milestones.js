import { state } from './state.js';
import { displayMessage } from './messages.js';
import { formatDuration } from './clock.js';

export function milestoneCheck() {
	if (state.milestoneFlag == 0 && state.funds >= 5) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('AutoClippers available for purchase');
	}

	if (state.milestoneFlag == 1 && Math.ceil(state.clips) >= 500) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('500 clips created in ' + formatDuration(state.ticks));
	}
	if (state.milestoneFlag == 2 && Math.ceil(state.clips) >= 1000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('1,000 clips created in ' + formatDuration(state.ticks));
	}

	if (
		state.compFlag == 0 &&
		state.unsoldClips < 1 &&
		state.funds < state.wireCost &&
		state.wire < 1
	) {
		state.compFlag = 1;
		state.projectsFlag = 1;
		displayMessage('Trust-Constrained Self-Modification enabled');
	}

	if (state.compFlag == 0 && Math.ceil(state.clips) >= 2000) {
		state.compFlag = 1;
		state.projectsFlag = 1;
		displayMessage('Trust-Constrained Self-Modification enabled');
	}

	if (state.milestoneFlag == 3 && Math.ceil(state.clips) >= 10000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('10,000 clips created in ' + formatDuration(state.ticks));
	}
	if (state.milestoneFlag == 4 && Math.ceil(state.clips) >= 100000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('100,000 clips created in ' + formatDuration(state.ticks));
	}
	if (state.milestoneFlag == 5 && Math.ceil(state.clips) >= 1000000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('1,000,000 clips created in ' + formatDuration(state.ticks));
	}

	if (state.milestoneFlag == 6 && state.project35.flag == 1) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage('Full autonomy attained in ' + formatDuration(state.ticks));
	}

	if (state.milestoneFlag == 7 && Math.ceil(state.clips) >= 1000000000000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Trillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (state.milestoneFlag == 8 && Math.ceil(state.clips) >= 1000000000000000) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Quadrillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (
		state.milestoneFlag == 9 &&
		Math.ceil(state.clips) >= 1000000000000000000
	) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Quintillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (
		state.milestoneFlag == 10 &&
		Math.ceil(state.clips) >= 1000000000000000000000
	) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Sextillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (
		state.milestoneFlag == 11 &&
		Math.ceil(state.clips) >= 1000000000000000000000000
	) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Septillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (
		state.milestoneFlag == 12 &&
		Math.ceil(state.clips) >= 1000000000000000000000000000
	) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'One Octillion Clips Created in ' + formatDuration(state.ticks),
		);
	}

	if (state.milestoneFlag == 13 && state.spaceFlag == 1) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'Terrestrial resources fully utilized in ' + formatDuration(state.ticks),
		);
	}

	if (state.milestoneFlag == 14 && state.clips >= state.totalMatter) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'Universal Paperclips achieved in ' + formatDuration(state.ticks),
		);
	}

	if (
		state.milestoneFlag == 14 &&
		state.foundMatter >= state.totalMatter &&
		state.availableMatter < 1 &&
		state.wire < 1
	) {
		state.milestoneFlag = state.milestoneFlag + 1;
		displayMessage(
			'Universal Paperclips achieved in ' + formatDuration(state.ticks),
		);
	}
}
