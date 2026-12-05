import type {addressSpecification_} from "../../../../address-specification/module.ts";
import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.2
 */
export class From<
	MailboxListToUse extends
		addressSpecification_.address_.mailboxList_.supported_.SupportedMailboxList,
>
	implements field_.FieldOfHeadersOfMessage
{
	public constructor(mailboxList: MailboxListToUse) {
		this.mailboxList = mailboxList;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`From`,
			this.mailboxList.serialize(),
		);
		return header;
	}
	public readonly mailboxList: MailboxListToUse;
}
