import { BehaviorSubject } from "rxjs";
import type { GameVersion, VersionId } from "../../domain/entities/version";
import { createVersionId } from "../../domain/entities/version";

export type DownloadStatus = "idle" | "updateAvailable" | "downloading" | "extracting" | "ready";

export interface DownloadState {
	status: DownloadStatus;
	versions: GameVersion[];
	currentVersion: GameVersion | null;
	selectedVersion: GameVersion | null;
	downloadTarget: GameVersion | null;
	progress: number;
	lastActionMessage: string | null;
}

type DownloadEvent =
	| { type: "SELECT_VERSION"; versionId: VersionId }
	| { type: "START_DOWNLOAD" }
	| { type: "PROGRESS"; value: number }
	| { type: "DOWNLOAD_COMPLETE" }
	| { type: "EXTRACTION_COMPLETE" }
	| { type: "RESET" };

export interface DownloadStateMachine {
	state$: BehaviorSubject<DownloadState>;
	send: (event: DownloadEvent) => void;
}

const seededVersions: GameVersion[] = [
	{
		id: createVersionId("3.0.0"),
		name: "3.0.0",
		releaseDate: "2025-11-28T09:00:00Z",
		notes: "The Songweaver update",
	},
	{
		id: createVersionId("2.5.1"),
		name: "2.5.1",
		releaseDate: "2025-10-12T09:00:00Z",
		notes: "Balance polish",
	},
	{
		id: createVersionId("2.0.1"),
		name: "2.0.1",
		releaseDate: "2025-08-27T09:00:00Z",
		notes: "Stability pass",
	},
];

const initialState: DownloadState = {
	status: "updateAvailable",
	versions: seededVersions,
	currentVersion: seededVersions[1],
	selectedVersion: seededVersions[0],
	downloadTarget: null,
	progress: 0,
	lastActionMessage: null,
};

const clampProgress = (value: number): number => Math.min(100, Math.max(0, value));

const deriveStatus = (state: DownloadState): DownloadStatus => {
	if (state.status === "downloading" || state.status === "extracting") {
		return state.status;
	}

	if (!state.currentVersion) {
		return "idle";
	}

	if (state.selectedVersion && state.selectedVersion.id !== state.currentVersion.id) {
		return "updateAvailable";
	}

	return "ready";
};

export const downloadMachine: DownloadStateMachine = (() => {
	const subject = new BehaviorSubject<DownloadState>(initialState);

	const send = (event: DownloadEvent): void => {
		const current = subject.getValue();

		switch (event.type) {
			case "SELECT_VERSION": {
				const nextSelected =
					current.versions.find((version) => version.id === event.versionId) ??
					current.selectedVersion;

				const nextState: DownloadState = {
					...current,
					selectedVersion: nextSelected,
					status: deriveStatus({
						...current,
						selectedVersion: nextSelected,
					}),
				};

				subject.next(nextState);
				return;
			}
			case "START_DOWNLOAD": {
				if (!current.selectedVersion) {
					return;
				}

				const nextState: DownloadState = {
					...current,
					status: "downloading",
					downloadTarget: current.selectedVersion,
					progress: 0,
					lastActionMessage: "download.started",
				};

				subject.next(nextState);
				return;
			}
			case "PROGRESS": {
				if (current.status !== "downloading") {
					return;
				}

				subject.next({
					...current,
					progress: clampProgress(event.value),
				});
				return;
			}
			case "DOWNLOAD_COMPLETE": {
				if (current.status !== "downloading") {
					return;
				}

				subject.next({
					...current,
					status: "extracting",
					progress: 100,
					lastActionMessage: "download.completed",
				});
				return;
			}
			case "EXTRACTION_COMPLETE": {
				if (current.status !== "extracting" || !current.downloadTarget) {
					return;
				}

				const nextState: DownloadState = {
					...current,
					status: "ready",
					currentVersion: current.downloadTarget,
					selectedVersion: current.downloadTarget,
					downloadTarget: null,
					progress: 0,
					lastActionMessage: "download.ready",
				};

				subject.next(nextState);
				return;
			}
			case "RESET": {
				subject.next(initialState);
				return;
			}
			default:
				return;
		}
	};

	return { state$: subject, send };
})();
