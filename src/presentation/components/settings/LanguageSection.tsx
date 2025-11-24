import ReactCountryFlag from "react-country-flag";
import { useTranslation } from "react-i18next";

interface LanguageSectionProps {
	value: string;
	onChange: (language: string) => void;
}

const languageOptions = [
	{ value: "pl", label: "Polski", countryCode: "PL" },
	{ value: "en", label: "English", countryCode: "US" },
] as const;

export function LanguageSection({ value, onChange }: LanguageSectionProps) {
	const { t } = useTranslation();

	return (
		<section aria-label={t("settings.language")} className="space-y-2">
			<p className="text-xs uppercase tracking-wide text-amber-300">{t("settings.language")}</p>
			<div className="space-y-2">
				{languageOptions.map((option) => {
					const isActive = option.value === value;
					return (
						<button
							key={option.value}
							type="button"
							onClick={() => onChange(option.value)}
							aria-pressed={isActive}
							className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition ${
								isActive
									? "border-amber-400 bg-amber-500/20"
									: "border-white/10 bg-slate-900/40 hover:border-amber-300/70"
							}`}
						>
							<ReactCountryFlag
								countryCode={option.countryCode}
								svg
								aria-hidden
								className="text-2xl drop-shadow"
								style={{ width: "1.75rem", height: "1.75rem" }}
							/>
							<span className="text-sm font-semibold text-amber-50">{option.label}</span>
						</button>
					);
				})}
			</div>
		</section>
	);
}
