import type {addressSpecification_} from "../../../../address-specification/module.ts";
import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.2
 */
export class Sender<
	MailboxToUse extends addressSpecification_.address_.mailbox_.Mailbox,
>
	implements field_.FieldOfHeadersOfMessage
{
	public constructor(mailbox: MailboxToUse) {
		this.mailbox = mailbox;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Sender`,
			this.mailbox.serialize(),
		);
		return header;
	}
	public readonly mailbox: MailboxToUse;
}
