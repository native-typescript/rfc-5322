import {addressSpecification_} from "../../../../address-specification/module.ts";
import type {header_} from "../../../../header/module.ts";
import {from_} from "../from/module.ts";
import {implementations_} from "../implementations/module.ts";
import {replyTo_} from "../reply-to/module.ts";
import {sender_} from "../sender/module.ts";
import type {supported_} from "../supported/module.ts";
export function computeOriginatorFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): supported_.SupportedOriginatorFieldsOfHeadersOfMessage {
	let from: from_.From<
		| addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList
		| addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList
	> | null = null;
	let replyTo: null | replyTo_.ReplyTo = null;
	let sender: null | sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox> =
		null;
	for (const header of headers) {
		switch (header.name) {
			case `From`: {
				if (from === null) {
					const mailboxList:
						| addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList
						| addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList =
						addressSpecification_.address_.mailboxList_.creatingFromString_.unsafely_.createMailboxListFromStringUnsafely(
							header.value,
						);
					from = new from_.From(mailboxList);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple From headers are not allowed`,
					);
					throw error;
				}
			}
			case `Reply-To`: {
				if (replyTo === null) {
					const replyToAddressList: addressSpecification_.address_.addressList_.AddressList =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					replyTo = new replyTo_.ReplyTo(replyToAddressList);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Reply-To headers are not allowed`,
					);
					throw error;
				}
			}
			case `Sender`: {
				if (sender === null) {
					const senderMailbox: addressSpecification_.address_.mailbox_.Mailbox =
						addressSpecification_.address_.mailbox_.creatingFromString_.unsafely_.createMailboxFromStringUnsafely(
							header.value,
						);
					sender = new sender_.Sender(senderMailbox);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Sender headers are not allowed`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	if (from === null) {
		const error: Error = new Error(`From header is missing`);
		throw error;
	} else {
		switch (from.mailboxList.type) {
			case addressSpecification_.address_.mailboxList_.implementations_
				.withMoreThanOneMailbox_.type_
				.typeOfWithMoreThanOneMailboxMailboxList: {
				if (sender === null) {
					const error: Error = new Error(
						`Sender header is required when there are multiple From addresses.`,
					);
					throw error;
				} else {
					const fromWithMoreThanOneMailboxInFrom: from_.From<addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList> =
						new from_.From(from.mailboxList);
					const originatorFields: implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage =
						new implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
							fromWithMoreThanOneMailboxInFrom,
							replyTo,
							sender,
						);
					return originatorFields;
				}
			}
			case addressSpecification_.address_.mailboxList_.implementations_
				.withJustOneMailbox_.type_.typeOfWithJustOneMailboxMailboxList: {
				const fromWithJustOneMailboxInFrom: from_.From<addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList> =
					new from_.From(from.mailboxList);
				const originatorFields: implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage =
					new implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
						fromWithJustOneMailboxInFrom,
						replyTo,
						sender,
					);
				return originatorFields;
			}
		}
	}
}
