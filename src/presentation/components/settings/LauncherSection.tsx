import { useRef } from "react";
import { useTranslation } from "react-i18next";

interface LauncherSectionProps {
	value: string;
	onChange: (launcherPath: string) => void;
}

export function LauncherSection({ value, onChange }: LauncherSectionProps) {
	const { t } = useTranslation();
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const handleBrowse = (): void => {
		fileInputRef.current?.click();
	};

	const handleFileChange = (): void => {
		const file = fileInputRef.current?.files?.[0];
		if (file) {
			onChange(file.name);
		}
	};

	return (
		<section className="space-y-2">
			<label className="block text-amber-100/80">
				<span className="text-xs uppercase text-amber-300">{t("settings.launcherPath")}</span>
				<div className="mt-1 flex items-center gap-2">
					<input
						type="text"
						value={value}
						onChange={(event) => onChange(event.target.value)}
						placeholder={t("settings.launcherPlaceholder")}
						className="flex-1 rounded-md border border-amber-700/60 bg-slate-800/80 p-2 text-amber-50 placeholder:text-amber-200/50"
					/>
					<button
						type="button"
						onClick={handleBrowse}
						className="rounded-md border border-amber-600/60 bg-amber-700/40 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-amber-100 transition hover:bg-amber-600/60"
					>
						{t("settings.browse")}
					</button>
					<input
						ref={fileInputRef}
						type="file"
						accept=".exe"
						className="hidden"
						onChange={handleFileChange}
					/>
				</div>
			</label>
			<p className="text-xs text-amber-200/70">{t("settings.launcherHelper")}</p>
		</section>
	);
}
