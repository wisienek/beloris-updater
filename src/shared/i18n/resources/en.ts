export const enTranslations = {
	translation: {
		app: {
			title: "BelorisRP Updater",
			tagline: "Prepare for your journey",
		},
		versions: {
			title: "Available Versions",
			current: "Current",
			selected: "Selected",
			released: "Released",
		},
		action: {
			download: "Download",
			launch: "Launch Game",
			downloading: "Downloading",
			extracting: "Extracting",
			progress: "{{value}}% complete",
			updateAvailable: "New version ready",
		},
		settings: {
			label: "Settings",
			language: "Language",
			gameLocation: "Game Folder",
			gameLauncher: "Launcher",
			gameLocationPlaceholder: "C:\\Games\\BelorisRP",
			gameLocationHelper: "Point the updater to your existing BelorisRP install.",
			launcherPath: "Launcher executable",
			launcherPlaceholder: "C:\\Launchers\\BelorisRP Launcher\\BelorisLauncher.exe",
			launcherHelper: "Provide the .exe we should run after updates.",
			browse: "Browse",
			close: "Close",
		},
		states: {
			idle: "Awaiting selection",
			updateAvailable: "Update available",
			ready: "Ready to play",
			downloading: "Downloading files",
			extracting: "Extracting mods",
		},
	},
} as const;
