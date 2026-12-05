import type {Group} from "../../Group.ts";
import {safely_} from "../safely/module.ts";
export function createGroupFromStringUnsafely(string: string): Group {
	const group: Group | null = safely_.createGroupFromStringSafely(string);
	if (group === null) {
		const error: Error = new Error(`Invalid group string.`);
		throw error;
	} else {
		return group;
	}
}
