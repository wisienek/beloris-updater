import { useTranslation } from "react-i18next";

interface GameLocationSectionProps {
	value: string;
	placeholder: string;
	onChange: (location: string) => void;
}

export function GameLocationSection({ value, placeholder, onChange }: GameLocationSectionProps) {
	const { t } = useTranslation();

	return (
		<section className="space-y-2">
			<label className="block text-amber-100/80">
				<span className="text-xs uppercase text-amber-300">{t("settings.gameLocation")}</span>
				<input
					type="text"
					value={value}
					onChange={(event) => onChange(event.target.value)}
					placeholder={placeholder}
					className="mt-1 w-full rounded-md border border-amber-700/60 bg-slate-800/80 p-2 text-amber-50 placeholder:text-amber-200/50"
				/>
			</label>
			<p className="text-xs text-amber-200/70">{t("settings.gameLocationHelper")}</p>
		</section>
	);
}
