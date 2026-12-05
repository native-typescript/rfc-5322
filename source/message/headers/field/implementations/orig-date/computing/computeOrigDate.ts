import {dateTime_} from "../../../../date-time/module.ts";
import type {header_} from "../../../../header/module.ts";
import {OrigDate} from "../OrigDate.ts";
export function computeOrigDate(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): OrigDate {
	let origDate: null | OrigDate = null;
	for (const header of headers) {
		switch (header.name) {
			case `Date`: {
				if (origDate === null) {
					const valueOfOrigDate: Date =
						dateTime_.creatingFromString_.unsafely_.createDateTimeFromStringUnsafely(
							header.value,
						);
					origDate = new OrigDate(valueOfOrigDate);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Date headers are not allowed.`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	if (origDate === null) {
		const error: Error = new Error(`A Date header is required.`);
		throw error;
	} else {
		return origDate;
	}
}
