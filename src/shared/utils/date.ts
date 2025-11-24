const formatter = new Intl.DateTimeFormat(undefined, {
	day: "2-digit",
	month: "short",
	year: "numeric",
});

export const format = (value: string): string => formatter.format(new Date(value));
