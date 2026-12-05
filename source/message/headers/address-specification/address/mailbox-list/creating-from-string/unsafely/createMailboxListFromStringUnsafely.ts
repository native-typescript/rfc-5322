import type {supported_} from "../../supported/module.ts";
import {safely_} from "../safely/module.ts";
export function createMailboxListFromStringUnsafely(
	string: string,
): supported_.SupportedMailboxList {
	const mailboxList: null | supported_.SupportedMailboxList =
		safely_.createMailboxListFromStringSafely(string);
	if (mailboxList === null) {
		const error: Error = new Error(`Invalid mailbox-list format.`);
		throw error;
	} else {
		return mailboxList;
	}
}
