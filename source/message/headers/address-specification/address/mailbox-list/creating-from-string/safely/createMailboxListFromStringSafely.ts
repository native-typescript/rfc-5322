import {mailbox_} from "../../../mailbox/module.ts";
import {implementations_} from "../../implementations/module.ts";
import type {supported_} from "../../supported/module.ts";
export function createMailboxListFromStringSafely(
	string: string,
): null | supported_.SupportedMailboxList {
	let mailboxAsString: string = ``;
	const mailboxes: mailbox_.Mailbox[] = [];
	for (const character of string) {
		if (character === `,`) {
			const mailbox: mailbox_.Mailbox | null =
				mailbox_.creatingFromString_.safely_.createMailboxFromStringSafely(
					mailboxAsString,
				);
			if (mailbox === null) {
				return null;
			} else {
				mailboxes.push(mailbox);
				mailboxAsString = ``;
				continue;
			}
		} else {
			mailboxAsString = `${mailboxAsString}${character}`;
			continue;
		}
	}
	const [firstMailbox, ...restMailboxes] = mailboxes;
	if (firstMailbox === undefined) {
		const lastMailbox: mailbox_.Mailbox | null =
			mailbox_.creatingFromString_.safely_.createMailboxFromStringSafely(
				mailboxAsString,
			);
		if (lastMailbox === null) {
			return null;
		} else {
			const mailboxList: implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList =
				new implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
					lastMailbox,
				);
			return mailboxList;
		}
	} else {
		const lastMailbox: mailbox_.Mailbox | null =
			mailbox_.creatingFromString_.safely_.createMailboxFromStringSafely(
				mailboxAsString,
			);
		if (lastMailbox === null) {
			return null;
		} else {
			const mailboxList: implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList =
				new implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
					firstMailbox,
					...restMailboxes,
					lastMailbox,
				);
			return mailboxList;
		}
	}
}
