import { useTranslation } from "react-i18next";
import { GameLocationSection } from "./GameLocationSection";
import { LanguageSection } from "./LanguageSection";
import { LauncherSection } from "./LauncherSection";

interface SettingsPanelProps {
	open: boolean;
	onClose: () => void;
	selectedLanguage: string;
	onLanguageChange: (language: string) => void;
	gameLocation: string;
	onGameLocationChange: (value: string) => void;
	launcherPath: string;
	onLauncherPathChange: (value: string) => void;
}

export function SettingsPanel({
	open,
	onClose,
	selectedLanguage,
	onLanguageChange,
	gameLocation,
	onGameLocationChange,
	launcherPath,
	onLauncherPathChange,
}: SettingsPanelProps) {
	const { t } = useTranslation();

	if (!open) {
		return null;
	}

	return (
		<div className="absolute left-4 top-16 z-50 w-80 rounded-xl border border-amber-500/60 bg-[#1a1009]/95 p-5 shadow-2xl">
			<div className="flex items-center justify-between">
				<p className="text-sm font-semibold uppercase tracking-wide text-amber-200">
					{t("settings.label")}
				</p>
				<button
					type="button"
					onClick={onClose}
					className="text-xs font-semibold uppercase tracking-wide text-amber-200 transition hover:text-amber-50"
				>
					{t("settings.close")}
				</button>
			</div>

			<div className="mt-4 space-y-6 text-sm">
				<LanguageSection value={selectedLanguage} onChange={onLanguageChange} />
				<GameLocationSection
					value={gameLocation}
					onChange={onGameLocationChange}
					placeholder={t("settings.gameLocationPlaceholder")}
				/>
				<LauncherSection value={launcherPath} onChange={onLauncherPathChange} />
			</div>
		</div>
	);
}
