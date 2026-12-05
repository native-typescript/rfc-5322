import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
import type {msgId_} from "../../../../msg-id/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.4
 */
export class MessageId implements field_.FieldOfHeadersOfMessage {
	public constructor(msgId: msgId_.MsgId) {
		this.msgId = msgId;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Message-ID`,
			this.msgId.serialize(),
		);
		return header;
	}
	public readonly msgId: msgId_.MsgId;
}
