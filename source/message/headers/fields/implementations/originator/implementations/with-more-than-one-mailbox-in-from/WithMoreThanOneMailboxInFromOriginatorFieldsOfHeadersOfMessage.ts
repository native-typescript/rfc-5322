import type {addressSpecification_} from "../../../../../address-specification/module.ts";
import type {header_} from "../../../../../header/module.ts";
import type {from_} from "../../from/module.ts";
import type {OriginatorFieldsOfHeadersOfMessage} from "../../OriginatorFieldsOfHeadersOfMessage.ts";
import type {replyTo_} from "../../reply-to/module.ts";
import type {sender_} from "../../sender/module.ts";
export class WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage implements OriginatorFieldsOfHeadersOfMessage<
	from_.From<addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList>,
	sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>
> {
	public constructor(
		from: from_.From<addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList>,
		replyTo: null | replyTo_.ReplyTo,
		sender: sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>,
	) {
		this.from = from;
		this.replyTo = replyTo;
		this.sender = sender;
	}
	public readonly from: from_.From<addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList>;
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		const fromHeader: header_.HeaderOfMessage = this.from.headerify();
		yield fromHeader;
		if (this.replyTo !== null) {
			const replyToHeader: header_.HeaderOfMessage = this.replyTo.headerify();
			yield replyToHeader;
		}
		const senderHeader: header_.HeaderOfMessage = this.sender.headerify();
		yield senderHeader;
		return;
	}
	public readonly replyTo: null | replyTo_.ReplyTo;
	public readonly sender: sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>;
}
