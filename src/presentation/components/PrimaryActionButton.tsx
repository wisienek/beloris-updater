import { useTranslation } from "react-i18next";
import type { DownloadState } from "../stores/downloadMachine";

interface PrimaryActionButtonProps {
	state: DownloadState;
	onAction: () => void;
}

const statusToLabel = (
	state: DownloadState,
	translate: ReturnType<typeof useTranslation>["t"]
): string => {
	switch (state.status) {
		case "downloading":
			return `${translate("action.downloading")} • ${state.progress}%`;
		case "extracting":
			return translate("action.extracting");
		case "ready":
			return translate("action.launch");
		case "updateAvailable":
		case "idle":
			return translate("action.download");
	}
};

export function PrimaryActionButton({ state, onAction }: PrimaryActionButtonProps) {
	const { t } = useTranslation();

	return (
		<button
			type="button"
			onClick={onAction}
			disabled={state.status === "downloading" || state.status === "extracting"}
			className="mt-8 w-full rounded-xl border border-amber-500 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-500 px-6 py-4 text-lg font-bold uppercase tracking-wider text-slate-900 shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-80 disabled:grayscale"
		>
			{statusToLabel(state, t)}
		</button>
	);
}
