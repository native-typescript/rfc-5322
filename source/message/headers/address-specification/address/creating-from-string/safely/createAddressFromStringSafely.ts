import type {Address} from "../../Address.ts";
import {group_} from "../../group/module.ts";
import {mailbox_} from "../../mailbox/module.ts";
export function createAddressFromStringSafely(string: string): Address | null {
	const group: group_.Group | null =
		group_.creatingFromString_.safely_.createGroupFromStringSafely(string);
	if (group === null) {
		const mailbox: mailbox_.Mailbox | null =
			mailbox_.creatingFromString_.safely_.createMailboxFromStringSafely(
				string,
			);
		if (mailbox === null) {
			return null;
		} else {
			return mailbox;
		}
	} else {
		return group;
	}
}
