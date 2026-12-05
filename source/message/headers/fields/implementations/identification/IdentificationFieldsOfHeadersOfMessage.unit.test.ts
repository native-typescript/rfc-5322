import {header_} from "../../../header/module.ts";
import {msgId_} from "../../../msg-id/module.ts";
import {IdentificationFieldsOfHeadersOfMessage} from "./IdentificationFieldsOfHeadersOfMessage.ts";
import {inReplyTo_} from "./in-reply-to/module.ts";
import {messageId_} from "./message-id/module.ts";
import {references_} from "./references/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`IdentificationFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`headerify yields in-reply-to message-id references in order`, async function executeTest(): Promise<void> {
		const fields = new IdentificationFieldsOfHeadersOfMessage(
			new inReplyTo_.InReplyTo(new msgId_.MsgId(`inreply`, `example.com`)),
			new messageId_.MessageId(new msgId_.MsgId(`message`, `example.com`)),
			new references_.References(new msgId_.MsgId(`ref`, `example.com`)),
		);
		expect(Array.from(fields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`In-Reply-To`, `<inreply@example.com>`),
			new header_.HeaderOfMessage(`Message-ID`, `<message@example.com>`),
			new header_.HeaderOfMessage(`References`, `<ref@example.com>`),
		]);
		return;
	});
	await test(`headerify skips null sections`, async function executeTest(): Promise<void> {
		const fields = new IdentificationFieldsOfHeadersOfMessage(null, null, null);
		expect(Array.from(fields.headerify())).toStrictEqual([]);
		return;
	});
});
