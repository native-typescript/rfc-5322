import {addressSpecification_} from "../../../address-specification/module.ts";
import {header_} from "../../../header/module.ts";
import {msgId_} from "../../../msg-id/module.ts";
import {block_} from "./block/module.ts";
import {computing_} from "./computing/module.ts";
import {ResentFieldsOfHeadersOfMessage} from "./ResentFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`ResentFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`headerify yields headers of each resent block`, async function executeTest(): Promise<void> {
		const block =
			new block_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
				new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
				new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`from`,
						`example.com`,
					),
				),
				new msgId_.MsgId(`message`, `example.com`),
				null,
				null,
				null,
				null,
			);
		const resentFields = new ResentFieldsOfHeadersOfMessage(block);
		expect(Array.from(resentFields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Wed, 02 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(`Resent-From`, `from@example.com`),
			new header_.HeaderOfMessage(`Resent-Message-ID`, `<message@example.com>`),
		]);
		return;
	});
});
await describe(`computeResentFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty resent fields when no resent headers exist`, async function executeTest(): Promise<void> {
		expect(computing_.computeResentFieldsOfHeadersOfMessage([])).toStrictEqual(
			new ResentFieldsOfHeadersOfMessage(),
		);
		return;
	});
	await test(`throws when resent block misses date`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeResent(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Resent-From`, `from@example.com`),
			]);
		}).toThrow(`A Resent-Date header is missing in resent block.`);
		return;
	});
	await test(`throws when resent block misses from`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeResent(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
			]);
		}).toThrow(`A Resent-From header is missing in resent block.`);
		return;
	});
	await test(`throws when multiple from addresses exist but sender is missing`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeResent(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(
					`Resent-From`,
					`a@example.com,b@example.com`,
				),
			]);
		}).toThrow(
			`A Resent-Sender header is required when there are multiple Resent-From addresses.`,
		);
		return;
	});
	await test(`throws on duplicate headers inside one resent block`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeResent(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(`Resent-From`, `a@example.com`),
				new header_.HeaderOfMessage(`Resent-From`, `b@example.com`),
			]);
		}).toThrow(
			`Multiple Resent-From headers are not allowed in a resent block.`,
		);
		return;
	});
	await test(`throws on duplicate Resent-Sender header`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeResent(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(
					`Resent-From`,
					`a@example.com,b@example.com`,
				),
				new header_.HeaderOfMessage(`Resent-Sender`, `sender@example.com`),
				new header_.HeaderOfMessage(`Resent-Sender`, `sender2@example.com`),
			]);
		}).toThrow(
			`Multiple Resent-Sender headers are not allowed in a resent block.`,
		);
		return;
	});
	await test(`throws on duplicate Resent-To Resent-Cc Resent-Bcc and Resent-Message-ID`, async function executeTest(): Promise<void> {
		expect(function attemptDuplicateResentTo(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(`Resent-From`, `a@example.com`),
				new header_.HeaderOfMessage(`Resent-To`, `to@example.com`),
				new header_.HeaderOfMessage(`Resent-To`, `to2@example.com`),
			]);
		}).toThrow(`Multiple Resent-To headers are not allowed in a resent block.`);
		expect(function attemptDuplicateResentCc(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(`Resent-From`, `a@example.com`),
				new header_.HeaderOfMessage(`Resent-Cc`, `cc@example.com`),
				new header_.HeaderOfMessage(`Resent-Cc`, `cc2@example.com`),
			]);
		}).toThrow(`Multiple Resent-Cc headers are not allowed in a resent block.`);
		expect(function attemptDuplicateResentBcc(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(`Resent-From`, `a@example.com`),
				new header_.HeaderOfMessage(`Resent-Bcc`, `bcc@example.com`),
				new header_.HeaderOfMessage(`Resent-Bcc`, `bcc2@example.com`),
			]);
		}).toThrow(
			`Multiple Resent-Bcc headers are not allowed in a resent block.`,
		);
		expect(function attemptDuplicateResentMessageId(): void {
			computing_.computeResentFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`Resent-Date`,
					`Wed, 2 Oct 2002 13:00:00 GMT`,
				),
				new header_.HeaderOfMessage(`Resent-From`, `a@example.com`),
				new header_.HeaderOfMessage(`Resent-Message-ID`, `<one@example.com>`),
				new header_.HeaderOfMessage(`Resent-Message-ID`, `<two@example.com>`),
			]);
		}).toThrow(
			`Multiple Resent-Message-ID headers are not allowed in a resent block.`,
		);
		return;
	});
	await test(`computes multiple valid resent blocks`, async function executeTest(): Promise<void> {
		const computed = computing_.computeResentFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Wed, 2 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(`Resent-From`, `first@example.com`),
			new header_.HeaderOfMessage(`Resent-Message-ID`, `<one@example.com>`),
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Thu, 3 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(
				`Resent-From`,
				`second@example.com,third@example.com`,
			),
			new header_.HeaderOfMessage(`Resent-Sender`, `sender@example.com`),
			new header_.HeaderOfMessage(`Resent-To`, `to@example.com`),
		]);
		expect(Array.from(computed.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Wed, 02 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(`Resent-From`, `first@example.com`),
			new header_.HeaderOfMessage(`Resent-Message-ID`, `<one@example.com>`),
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Thu, 03 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(
				`Resent-From`,
				`second@example.com,third@example.com`,
			),
			new header_.HeaderOfMessage(`Resent-Sender`, `sender@example.com`),
			new header_.HeaderOfMessage(`Resent-To`, `to@example.com`),
		]);
		return;
	});
});
