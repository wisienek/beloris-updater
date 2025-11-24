import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";
import backgroundImage from "./assets/background.png";
import crestIcon from "./assets/icon.png";
import type { VersionId } from "./domain/entities/version";
import { useObservable } from "./hooks/useObservable";
import { PrimaryActionButton } from "./presentation/components/PrimaryActionButton";
import { StatusPanel } from "./presentation/components/StatusPanel";
import { SettingsPanel } from "./presentation/components/settings";
import { VersionPicker } from "./presentation/components/VersionPicker";
import { downloadMachine } from "./presentation/stores/downloadMachine";

function App() {
	const { t, i18n } = useTranslation();
	const machineState = useObservable(downloadMachine.state$, downloadMachine.state$.getValue());
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [gameLocation, setGameLocation] = useState("");
	const [launcherPath, setLauncherPath] = useState("");
	const timersRef = useRef<number[]>([]);

	useEffect(() => {
		return () => {
			timersRef.current.forEach((timeoutId) => {
				window.clearTimeout(timeoutId);
			});
			timersRef.current = [];
		};
	}, []);

	const handleSelect = (versionId: VersionId): void => {
		downloadMachine.send({ type: "SELECT_VERSION", versionId });
	};

	const enqueueTimeout = (callback: () => void, delay: number): void => {
		const timeoutId = window.setTimeout(() => {
			callback();
		}, delay);
		timersRef.current.push(timeoutId);
	};

	const startDownloadFlow = (): void => {
		downloadMachine.send({ type: "START_DOWNLOAD" });

		const checkpoints = [15, 40, 65, 85];
		checkpoints.forEach((progress, index) => {
			enqueueTimeout(
				() => downloadMachine.send({ type: "PROGRESS", value: progress }),
				(index + 1) * 800
			);
		});

		enqueueTimeout(() => {
			downloadMachine.send({ type: "PROGRESS", value: 100 });
			downloadMachine.send({ type: "DOWNLOAD_COMPLETE" });
			enqueueTimeout(() => {
				downloadMachine.send({ type: "EXTRACTION_COMPLETE" });
			}, 1600);
		}, 4200);
	};

	const handlePrimaryAction = (): void => {
		if (machineState.status === "downloading" || machineState.status === "extracting") {
			return;
		}

		if (machineState.status === "ready") {
			// Placeholder for launching the game via Tauri command.
			console.info("Launching game via:", launcherPath || "default", "at", gameLocation);
			return;
		}

		startDownloadFlow();
	};

	return (
		<div
			className="app-root"
			style={{
				backgroundImage: `url(${backgroundImage})`,
			}}
		>
			<div className="app-overlay" />
			<div className="app-gradient" />

			<div className="app-content">
				<button
					type="button"
					className="settings-trigger"
					aria-label={t("settings.label")}
					onClick={() => setSettingsOpen((previous) => !previous)}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="currentColor"
						className="h-5 w-5"
					>
						<title>{t("settings.label")}</title>
						<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.89 3.318.884 2.428 2.428a1.724 1.724 0 0 0 1.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.89 1.543-.885 3.318-2.428 2.428a1.724 1.724 0 0 0-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.89-3.318-.885-2.428-2.428a1.724 1.724 0 0 0-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.89-1.543.885-3.318 2.428-2.428.996.575 2.245.129 2.573-1.066z" />
						<path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
					</svg>
				</button>

				<SettingsPanel
					open={settingsOpen}
					onClose={() => setSettingsOpen(false)}
					selectedLanguage={i18n.language}
					onLanguageChange={(lng) => {
						void i18n.changeLanguage(lng);
					}}
					gameLocation={gameLocation}
					onGameLocationChange={setGameLocation}
					launcherPath={launcherPath}
					onLauncherPathChange={(value) => {
						setLauncherPath(value);
					}}
				/>

				<section className="hero-card">
					<div className="hero-info">
						<img src={crestIcon} alt="Bella Realms crest" className="hero-icon" />
						<div>
							<p className="hero-title">{t("app.title")}</p>
							<p className="hero-tagline">{t("app.tagline")}</p>
						</div>
					</div>

					<StatusPanel state={machineState} />
				</section>

				<section className="versions-panel">
					<div className="panel-header">
						<p className="panel-title">{t("versions.title")}</p>
						<p className="panel-subtitle">{t("action.updateAvailable")}</p>
					</div>
					<VersionPicker
						versions={machineState.versions}
						currentVersion={machineState.currentVersion}
						selectedVersion={machineState.selectedVersion}
						onSelect={handleSelect}
					/>
				</section>

				<PrimaryActionButton state={machineState} onAction={handlePrimaryAction} />
			</div>
		</div>
	);
}

export default App;
