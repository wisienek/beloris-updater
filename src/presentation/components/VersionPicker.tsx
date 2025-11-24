import { useTranslation } from "react-i18next";
import type { GameVersion, VersionId } from "../../domain/entities/version";
import { format } from "../../shared/utils/date";

interface VersionPickerProps {
	versions: GameVersion[];
	currentVersion: GameVersion | null;
	selectedVersion: GameVersion | null;
	onSelect: (id: VersionId) => void;
}

export function VersionPicker({
	versions,
	currentVersion,
	selectedVersion,
	onSelect,
}: VersionPickerProps) {
	const { t } = useTranslation();

	return (
		<div className="space-y-4">
			{versions.map((version) => {
				const isCurrent = currentVersion?.id === version.id;
				const isSelected = selectedVersion?.id === version.id;

				return (
					<button
						key={version.id}
						type="button"
						onClick={() => onSelect(version.id)}
						className={`group flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition hover:bg-emerald-500/10 ${
							isSelected
								? "border-emerald-400 bg-emerald-600/15"
								: "border-white/15 bg-black/40 hover:border-emerald-300/70"
						}`}
					>
						<div>
							<p className="text-lg font-semibold text-emerald-100">{version.name}</p>
							<p className="text-xs uppercase tracking-wide text-emerald-50/80">
								{format(version.releaseDate)}
							</p>
						</div>
						<div className="text-right text-xs font-semibold text-emerald-200">
							{isCurrent ? t("versions.current") : isSelected ? t("versions.selected") : ""}
						</div>
					</button>
				);
			})}
		</div>
	);
}
