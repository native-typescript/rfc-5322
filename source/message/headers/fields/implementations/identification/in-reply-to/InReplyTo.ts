import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
import type {msgId_} from "../../../../msg-id/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.4
 */
export class InReplyTo implements field_.FieldOfHeadersOfMessage {
	public constructor(
		...msgIds: readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])]
	) {
		this.msgIds = msgIds;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`In-Reply-To`,
			this.msgIds
				.map<string>(function serializeMsgId(msgId: msgId_.MsgId): string {
					const serializedMsgId: string = msgId.serialize();
					return serializedMsgId;
				})
				.join(``),
		);
		return header;
	}
	public readonly msgIds: readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])];
}
