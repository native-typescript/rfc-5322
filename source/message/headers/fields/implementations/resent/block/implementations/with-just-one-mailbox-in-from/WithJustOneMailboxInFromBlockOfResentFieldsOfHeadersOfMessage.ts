import type {addressSpecification_} from "../../../../../../address-specification/module.ts";
import {header_} from "../../../../../../header/module.ts";
import type {msgId_} from "../../../../../../msg-id/module.ts";
import type {BlockOfResentFieldsOfHeadersOfMessage} from "../../BlockOfResentFieldsOfHeadersOfMessage.ts";
export class WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage implements BlockOfResentFieldsOfHeadersOfMessage<
	addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList,
	addressSpecification_.address_.mailbox_.Mailbox | null
> {
	public constructor(
		date: Date,
		from: addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList,
		messageId: msgId_.MsgId | null,
		sender: addressSpecification_.address_.mailbox_.Mailbox | null,
		to: addressSpecification_.address_.addressList_.AddressList | null,
		cc: addressSpecification_.address_.addressList_.AddressList | null,
		bcc: addressSpecification_.address_.addressList_.AddressList | null,
	) {
		this.date = date;
		this.from = from;
		this.messageId = messageId;
		this.sender = sender;
		this.to = to;
		this.cc = cc;
		this.bcc = bcc;
	}
	public readonly bcc: addressSpecification_.address_.addressList_.AddressList | null;
	public readonly cc: addressSpecification_.address_.addressList_.AddressList | null;
	public readonly date: Date;
	public readonly from: addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList;
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		const resentDateHeader: header_.HeaderOfMessage =
			new header_.HeaderOfMessage(`Resent-Date`, this.date.toUTCString());
		yield resentDateHeader;
		const resentFromHeader: header_.HeaderOfMessage =
			new header_.HeaderOfMessage(`Resent-From`, this.from.serialize());
		yield resentFromHeader;
		if (this.bcc !== null) {
			const resentBccHeader: header_.HeaderOfMessage =
				new header_.HeaderOfMessage(`Resent-Bcc`, this.bcc.serialize());
			yield resentBccHeader;
		}
		if (this.cc !== null) {
			const resentCcHeader: header_.HeaderOfMessage =
				new header_.HeaderOfMessage(`Resent-Cc`, this.cc.serialize());
			yield resentCcHeader;
		}
		if (this.messageId !== null) {
			const resentMessageIdHeader: header_.HeaderOfMessage =
				new header_.HeaderOfMessage(
					`Resent-Message-ID`,
					this.messageId.serialize(),
				);
			yield resentMessageIdHeader;
		}
		if (this.sender !== null) {
			const resentSenderHeader: header_.HeaderOfMessage =
				new header_.HeaderOfMessage(`Resent-Sender`, this.sender.serialize());
			yield resentSenderHeader;
		}
		if (this.to !== null) {
			const resentToHeader: header_.HeaderOfMessage =
				new header_.HeaderOfMessage(`Resent-To`, this.to.serialize());
			yield resentToHeader;
		}
		return;
	}
	public readonly messageId: msgId_.MsgId | null;
	public readonly sender: addressSpecification_.address_.mailbox_.Mailbox | null;
	public readonly to: addressSpecification_.address_.addressList_.AddressList | null;
}
