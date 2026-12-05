import type {DateTime} from "../../DateTime.ts";
import {safely_} from "../safely/module.ts";
export function createDateTimeFromStringUnsafely(string: string): DateTime {
	const dateTime: DateTime | null =
		safely_.createDateTimeFromStringSafely(string);
	if (dateTime === null) {
		const error: Error = new Error(`Invalid date-time string.`);
		throw error;
	} else {
		return dateTime;
	}
}
