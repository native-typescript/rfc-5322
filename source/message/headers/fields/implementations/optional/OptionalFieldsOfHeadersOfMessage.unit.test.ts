import {header_} from "../../../header/module.ts";
import {computing_} from "./computing/module.ts";
import {OptionalFieldsOfHeadersOfMessage} from "./OptionalFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`OptionalFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`headerify yields stored headers in order`, async function executeTest(): Promise<void> {
		const optionalFields = new OptionalFieldsOfHeadersOfMessage(
			new header_.HeaderOfMessage(`X-One`, `1`),
			new header_.HeaderOfMessage(`X-Two`, `2`),
		);
		expect(Array.from(optionalFields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`X-One`, `1`),
			new header_.HeaderOfMessage(`X-Two`, `2`),
		]);
		return;
	});
});
await describe(`computeOptionalFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty optional fields for empty input`, async function executeTest(): Promise<void> {
		expect(
			computing_.computeOptionalFieldsOfHeadersOfMessage([]),
		).toStrictEqual(new OptionalFieldsOfHeadersOfMessage());
		return;
	});
	await test(`collects only optional headers and ignores standard ones`, async function executeTest(): Promise<void> {
		const computed = computing_.computeOptionalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`From`, `alice@example.com`),
			new header_.HeaderOfMessage(`X-Custom`, `custom`),
			new header_.HeaderOfMessage(`Subject`, `subject`),
			new header_.HeaderOfMessage(`X-Trace`, `trace`),
		]);
		expect(computed).toStrictEqual(
			new OptionalFieldsOfHeadersOfMessage(
				new header_.HeaderOfMessage(`X-Custom`, `custom`),
				new header_.HeaderOfMessage(`X-Trace`, `trace`),
			),
		);
		return;
	});
	await test(`ignores all standard RFC5322 header names`, async function executeTest(): Promise<void> {
		const computed = computing_.computeOptionalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Bcc`, `v`),
			new header_.HeaderOfMessage(`Cc`, `v`),
			new header_.HeaderOfMessage(`Comments`, `v`),
			new header_.HeaderOfMessage(`Date`, `v`),
			new header_.HeaderOfMessage(`From`, `v`),
			new header_.HeaderOfMessage(`In-Reply-To`, `v`),
			new header_.HeaderOfMessage(`Keywords`, `v`),
			new header_.HeaderOfMessage(`Message-ID`, `v`),
			new header_.HeaderOfMessage(`Received`, `v`),
			new header_.HeaderOfMessage(`References`, `v`),
			new header_.HeaderOfMessage(`Reply-To`, `v`),
			new header_.HeaderOfMessage(`Resent-Bcc`, `v`),
			new header_.HeaderOfMessage(`Resent-Cc`, `v`),
			new header_.HeaderOfMessage(`Resent-Date`, `v`),
			new header_.HeaderOfMessage(`Resent-From`, `v`),
			new header_.HeaderOfMessage(`Resent-Message-ID`, `v`),
			new header_.HeaderOfMessage(`Resent-Reply-To`, `v`),
			new header_.HeaderOfMessage(`Resent-Sender`, `v`),
			new header_.HeaderOfMessage(`Resent-To`, `v`),
			new header_.HeaderOfMessage(`Return-Path`, `v`),
			new header_.HeaderOfMessage(`Sender`, `v`),
			new header_.HeaderOfMessage(`Subject`, `v`),
			new header_.HeaderOfMessage(`To`, `v`),
		]);
		expect(computed).toStrictEqual(new OptionalFieldsOfHeadersOfMessage());
		return;
	});
});
