import type {Mailbox} from "../../Mailbox.ts";
import {safely_} from "../safely/module.ts";
export function createMailboxFromStringUnsafely(string: string): Mailbox {
	const mailbox: Mailbox | null = safely_.createMailboxFromStringSafely(string);
	if (mailbox === null) {
		const error: Error = new Error(`Invalid mailbox string.`);
		throw error;
	} else {
		return mailbox;
	}
}
