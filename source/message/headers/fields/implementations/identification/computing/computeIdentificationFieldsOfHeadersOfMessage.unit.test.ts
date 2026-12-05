import {header_} from "../../../../header/module.ts";
import {msgId_} from "../../../../msg-id/module.ts";
import {IdentificationFieldsOfHeadersOfMessage} from "../IdentificationFieldsOfHeadersOfMessage.ts";
import {inReplyTo_} from "../in-reply-to/module.ts";
import {messageId_} from "../message-id/module.ts";
import {references_} from "../references/module.ts";
import {computeIdentificationFieldsOfHeadersOfMessage} from "./computeIdentificationFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`computeIdentificationFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty object when Message-ID is missing`, async function executeTest(): Promise<void> {
		expect(computeIdentificationFieldsOfHeadersOfMessage([])).toStrictEqual(
			new IdentificationFieldsOfHeadersOfMessage(null, null, null),
		);
		return;
	});
	await test(`throws when multiple Message-ID headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeIdentification(): void {
			computeIdentificationFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Message-ID`, `<left@right>`),
				new header_.HeaderOfMessage(`Message-ID`, `<other@right>`),
			]);
		}).toThrow(`Multiple Message-ID headers are not allowed`);
		return;
	});
	await test(`throws when multiple In-Reply-To headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeIdentification(): void {
			computeIdentificationFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`In-Reply-To`, `<left@right>`),
				new header_.HeaderOfMessage(`In-Reply-To`, `<other@right>`),
			]);
		}).toThrow(`Multiple In-Reply-To headers are not allowed`);
		return;
	});
	await test(`throws when multiple References headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeIdentification(): void {
			computeIdentificationFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`References`, `<left@right>`),
				new header_.HeaderOfMessage(`References`, `<other@right>`),
			]);
		}).toThrow(`Multiple References headers are not allowed`);
		return;
	});
	await test(`returns messageId for single header`, async function executeTest(): Promise<void> {
		const identification = computeIdentificationFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Message-ID`, `<left@right>`),
		]);
		expect(identification).toStrictEqual(
			new IdentificationFieldsOfHeadersOfMessage(
				null,
				new messageId_.MessageId(new msgId_.MsgId(`left`, `right`)),
				null,
			),
		);
		return;
	});
	await test(`returns inReplyTo and references when present`, async function executeTest(): Promise<void> {
		const identification = computeIdentificationFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(
				`In-Reply-To`,
				`<inreply@right><inreply2@right>`,
			),
			new header_.HeaderOfMessage(`Message-ID`, `<left@right>`),
			new header_.HeaderOfMessage(`References`, `<ref1@right> <ref2@right>`),
		]);
		expect(identification).toStrictEqual(
			new IdentificationFieldsOfHeadersOfMessage(
				new inReplyTo_.InReplyTo(
					new msgId_.MsgId(`inreply`, `right`),
					new msgId_.MsgId(`inreply2`, `right`),
				),
				new messageId_.MessageId(new msgId_.MsgId(`left`, `right`)),
				new references_.References(
					new msgId_.MsgId(`ref1`, `right`),
					new msgId_.MsgId(`ref2`, `right`),
				),
			),
		);
		return;
	});
	return;
});
