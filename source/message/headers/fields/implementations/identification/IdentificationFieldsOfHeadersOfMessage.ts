import type {header_} from "../../../header/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {inReplyTo_} from "./in-reply-to/module.ts";
import type {messageId_} from "./message-id/module.ts";
import type {references_} from "./references/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.4
 */
export class IdentificationFieldsOfHeadersOfMessage implements FieldsOfHeadersOfMessage {
	public constructor(
		inReplyTo: inReplyTo_.InReplyTo | null,
		messageId: messageId_.MessageId | null,
		references: null | references_.References,
	) {
		this.inReplyTo = inReplyTo;
		this.messageId = messageId;
		this.references = references;
	}
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		if (this.inReplyTo !== null) {
			const header: header_.HeaderOfMessage = this.inReplyTo.headerify();
			yield header;
		}
		if (this.messageId !== null) {
			const header: header_.HeaderOfMessage = this.messageId.headerify();
			yield header;
		}
		if (this.references !== null) {
			const header: header_.HeaderOfMessage = this.references.headerify();
			yield header;
		}
		return;
	}
	public readonly inReplyTo: inReplyTo_.InReplyTo | null;
	public readonly messageId: messageId_.MessageId | null;
	public readonly references: null | references_.References;
}
