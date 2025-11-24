export const plTranslations = {
	translation: {
		app: {
			title: "BelorisRP Aktualizator",
			tagline: "Przygotuj się na rozgrywkę",
		},
		versions: {
			title: "Dostępne wersje",
			current: "Zainstalowana",
			selected: "Wybrana",
			released: "Data wydania",
		},
		action: {
			download: "Pobierz",
			launch: "Uruchom grę",
			downloading: "Pobieranie",
			extracting: "Wypakowywanie",
			progress: "{{value}}% ukończono",
			updateAvailable: "Nowa wersja gotowa",
		},
		settings: {
			label: "Ustawienia",
			language: "Język",
			gameLocation: "Folder gry",
			gameLauncher: "Launcher",
			gameLocationPlaceholder: "C:\\Gry\\BelorisRP",
			gameLocationHelper: "Wskaż folder z obecną instalacją BelorisRP.",
			launcherPath: "Plik wykonywalny launchera",
			launcherPlaceholder: "C:\\Launchery\\BelorisRP\\BelorisLauncher.exe",
			launcherHelper: "Podaj plik .exe, który uruchomimy po aktualizacji.",
			browse: "Wybierz plik",
			close: "Zamknij",
		},
		states: {
			idle: "Wybierz wersję",
			updateAvailable: "Nowa aktualizacja",
			ready: "Gotowe do gry",
			downloading: "Pobieranie plików",
			extracting: "Wypakowywanie modów",
		},
	},
} as const;
