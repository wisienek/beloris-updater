import { useTranslation } from "react-i18next";
import type { DownloadState } from "../stores/downloadMachine";

interface StatusPanelProps {
	state: DownloadState;
}

export function StatusPanel({ state }: StatusPanelProps) {
	const { t } = useTranslation();

	return (
		<div className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1e120a] to-[#120905]/80 p-4 text-sm text-amber-100 shadow-inner">
			<p className="text-xs uppercase tracking-widest text-amber-300">
				{t(`states.${state.status}`)}
			</p>
			{state.status === "downloading" && (
				<div className="mt-3">
					<div className="h-2 rounded-full bg-black/50">
						<div
							className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all"
							style={{ width: `${state.progress}%` }}
						/>
					</div>
					<p className="mt-2 text-xs font-semibold text-amber-100">
						{t("action.progress", { value: state.progress })}
					</p>
				</div>
			)}
			{state.status === "extracting" && (
				<p className="mt-2 text-xs text-amber-200">{t("action.extracting")}</p>
			)}
			{state.status === "ready" && state.currentVersion && (
				<p className="mt-2 text-xs text-amber-100">
					{t("versions.current")}: {state.currentVersion.name}
				</p>
			)}
		</div>
	);
}
