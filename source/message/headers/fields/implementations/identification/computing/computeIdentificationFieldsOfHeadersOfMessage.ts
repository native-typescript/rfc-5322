import type {header_} from "../../../../header/module.ts";
import {msgId_} from "../../../../msg-id/module.ts";
import {IdentificationFieldsOfHeadersOfMessage} from "../IdentificationFieldsOfHeadersOfMessage.ts";
import {inReplyTo_} from "../in-reply-to/module.ts";
import {messageId_} from "../message-id/module.ts";
import {references_} from "../references/module.ts";
import {creatingMsgIdFromString_} from "./creating-msg-id-from-string/module.ts";
export function computeIdentificationFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): IdentificationFieldsOfHeadersOfMessage {
	let inReplyTo: inReplyTo_.InReplyTo | null = null;
	let messageId: messageId_.MessageId | null = null;
	let references: null | readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])] =
		null;
	for (const header of headers) {
		switch (header.name) {
			case `In-Reply-To`: {
				if (inReplyTo === null) {
					inReplyTo = new inReplyTo_.InReplyTo(
						...creatingMsgIdFromString_.unsafely_.createMsgIdsFromStringUnsafely(
							header.value,
						),
					);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple In-Reply-To headers are not allowed.`,
					);
					throw error;
				}
			}
			case `Message-ID`: {
				if (messageId === null) {
					messageId = new messageId_.MessageId(
						msgId_.creatingFromString_.unsafely_.createMsgIdFromStringUnsafely(
							header.value,
						),
					);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Message-ID headers are not allowed.`,
					);
					throw error;
				}
			}
			case `References`: {
				if (references === null) {
					references =
						creatingMsgIdFromString_.unsafely_.createMsgIdsFromStringUnsafely(
							header.value,
						);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple References headers are not allowed.`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	const identificationFields: IdentificationFieldsOfHeadersOfMessage =
		new IdentificationFieldsOfHeadersOfMessage(
			inReplyTo,
			messageId,
			references === null ? null : new references_.References(...references),
		);
	return identificationFields;
}
