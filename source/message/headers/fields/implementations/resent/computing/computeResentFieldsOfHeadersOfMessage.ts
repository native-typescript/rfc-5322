import {addressSpecification_} from "../../../../address-specification/module.ts";
import type {header_} from "../../../../header/module.ts";
import {msgId_} from "../../../../msg-id/module.ts";
import {block_} from "../block/module.ts";
import {ResentFieldsOfHeadersOfMessage} from "../ResentFieldsOfHeadersOfMessage.ts";
export function computeResentFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): ResentFieldsOfHeadersOfMessage {
	const blocks: block_.supported_.SupportedBlockOfResentFieldsOfHeadersOfMessage[] =
		[];
	let hasCurrentBlock: boolean = false;
	let currentBcc: addressSpecification_.address_.addressList_.AddressList | null =
		null;
	let currentCc: addressSpecification_.address_.addressList_.AddressList | null =
		null;
	let currentDate: Date | null = null;
	let currentFrom: addressSpecification_.address_.mailboxList_.supported_.SupportedMailboxList | null =
		null;
	let currentMessageId: msgId_.MsgId | null = null;
	let currentSender: addressSpecification_.address_.mailbox_.Mailbox | null =
		null;
	let currentTo: addressSpecification_.address_.addressList_.AddressList | null =
		null;
	for (const header of headers) {
		switch (header.name) {
			case `Resent-Date`: {
				if (hasCurrentBlock) {
					if (currentDate === null) {
						const error: Error = new Error(
							`A Resent-Date header is missing in resent block.`,
						);
						throw error;
					}
					if (currentFrom === null) {
						const error: Error = new Error(
							`A Resent-From header is missing in resent block.`,
						);
						throw error;
					}
					if (
						currentFrom.type
						=== addressSpecification_.address_.mailboxList_.implementations_
							.withMoreThanOneMailbox_.type_
							.typeOfWithMoreThanOneMailboxMailboxList
					) {
						if (currentSender === null) {
							const error: Error = new Error(
								`A Resent-Sender header is required when there are multiple Resent-From addresses.`,
							);
							throw error;
						} else {
							const block: block_.implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage =
								new block_.implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
									currentDate,
									currentFrom,
									currentMessageId,
									currentSender,
									currentTo,
									currentCc,
									currentBcc,
								);
							blocks.push(block);
						}
					} else {
						const block: block_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage =
							new block_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
								currentDate,
								currentFrom,
								currentMessageId,
								currentSender,
								currentTo,
								currentCc,
								currentBcc,
							);
						blocks.push(block);
					}
					currentBcc = null;
					currentCc = null;
					currentFrom = null;
					currentMessageId = null;
					currentSender = null;
					currentTo = null;
				}
				currentDate = new Date(header.value);
				hasCurrentBlock = true;
				continue;
			}
			case `Resent-From`: {
				if (currentFrom === null) {
					currentFrom =
						addressSpecification_.address_.mailboxList_.creatingFromString_.unsafely_.createMailboxListFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-From headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			case `Resent-Sender`: {
				if (currentSender === null) {
					currentSender =
						addressSpecification_.address_.mailbox_.creatingFromString_.unsafely_.createMailboxFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-Sender headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			case `Resent-To`: {
				if (currentTo === null) {
					currentTo =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-To headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			case `Resent-Cc`: {
				if (currentCc === null) {
					currentCc =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-Cc headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			case `Resent-Bcc`: {
				if (currentBcc === null) {
					currentBcc =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-Bcc headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			case `Resent-Message-ID`: {
				if (currentMessageId === null) {
					currentMessageId =
						msgId_.creatingFromString_.unsafely_.createMsgIdFromStringUnsafely(
							header.value,
						);
					hasCurrentBlock = true;
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Resent-Message-ID headers are not allowed in a resent block.`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	if (hasCurrentBlock) {
		if (currentDate === null) {
			const error: Error = new Error(
				`A Resent-Date header is missing in resent block.`,
			);
			throw error;
		}
		if (currentFrom === null) {
			const error: Error = new Error(
				`A Resent-From header is missing in resent block.`,
			);
			throw error;
		}
		if (
			currentFrom.type
			=== addressSpecification_.address_.mailboxList_.implementations_
				.withMoreThanOneMailbox_.type_.typeOfWithMoreThanOneMailboxMailboxList
		) {
			if (currentSender === null) {
				const error: Error = new Error(
					`A Resent-Sender header is required when there are multiple Resent-From addresses.`,
				);
				throw error;
			} else {
				const block: block_.implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage =
					new block_.implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
						currentDate,
						currentFrom,
						currentMessageId,
						currentSender,
						currentTo,
						currentCc,
						currentBcc,
					);
				blocks.push(block);
			}
		} else {
			const block: block_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage =
				new block_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
					currentDate,
					currentFrom,
					currentMessageId,
					currentSender,
					currentTo,
					currentCc,
					currentBcc,
				);
			blocks.push(block);
		}
	}
	const resentFields: ResentFieldsOfHeadersOfMessage =
		new ResentFieldsOfHeadersOfMessage(...blocks);
	return resentFields;
}
