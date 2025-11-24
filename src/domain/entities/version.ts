export type VersionId = string & { readonly __brand: "VersionId" };

export interface GameVersion {
	id: VersionId;
	name: string;
	releaseDate: string; // ISO date string
	notes?: string;
}

export const createVersionId = (value: string): VersionId => value as VersionId;
