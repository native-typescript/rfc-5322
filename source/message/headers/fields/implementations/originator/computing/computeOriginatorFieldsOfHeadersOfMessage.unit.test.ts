import {addressSpecification_} from "../../../../address-specification/module.ts";
import {header_} from "../../../../header/module.ts";
import {from_} from "../from/module.ts";
import {implementations_} from "../implementations/module.ts";
import {replyTo_} from "../reply-to/module.ts";
import {sender_} from "../sender/module.ts";
import {computeOriginatorFieldsOfHeadersOfMessage} from "./computeOriginatorFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`computeOriginatorFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`throws when From header is missing`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeOriginator(): void {
			computeOriginatorFieldsOfHeadersOfMessage([]);
		}).toThrow(`From header is missing`);
		return;
	});
	await test(`throws when multiple From headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeOriginator(): void {
			computeOriginatorFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`From`, `alice@example.com`),
				new header_.HeaderOfMessage(`From`, `bob@example.com`),
			]);
		}).toThrow(`Multiple From headers are not allowed`);
		return;
	});
	await test(`throws when Sender header is missing and From has multiple mailboxes`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeOriginator(): void {
			computeOriginatorFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(
					`From`,
					`alice@example.com,bob@example.com`,
				),
			]);
		}).toThrow(
			`Sender header is required when there are multiple From addresses`,
		);
		return;
	});
	await test(`returns originator without sender for single From mailbox`, async function executeTest(): Promise<void> {
		const originator = computeOriginatorFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`From`, `alice@example.com`),
		]);
		expect(originator).toStrictEqual(
			new implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`alice`,
							`example.com`,
						),
					),
				),
				null,
				null,
			),
		);
		return;
	});
	await test(`throws when multiple Sender headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeOriginator(): void {
			computeOriginatorFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`From`, `alice@example.com`),
				new header_.HeaderOfMessage(`Sender`, `bob@example.com`),
				new header_.HeaderOfMessage(`Sender`, `carol@example.com`),
			]);
		}).toThrow(`Multiple Sender headers are not allowed`);
		return;
	});
	await test(`returns originator with sender for single From mailbox`, async function executeTest(): Promise<void> {
		const originator = computeOriginatorFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`From`, `alice@example.com`),
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		]);
		expect(originator).toStrictEqual(
			new implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`alice`,
							`example.com`,
						),
					),
				),
				null,
				new sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`sender`,
						`example.com`,
					),
				),
			),
		);
		return;
	});
	await test(`returns originator with sender for multiple From mailboxes`, async function executeTest(): Promise<void> {
		const originator = computeOriginatorFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`From`, `alice@example.com,bob@example.com`),
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		]);
		expect(originator).toStrictEqual(
			new implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`alice`,
							`example.com`,
						),
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`bob`,
							`example.com`,
						),
					),
				),
				null,
				new sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`sender`,
						`example.com`,
					),
				),
			),
		);
		return;
	});
	await test(`returns originator with reply-to for single From mailbox`, async function executeTest(): Promise<void> {
		const originator = computeOriginatorFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`From`, `alice@example.com`),
			new header_.HeaderOfMessage(`Reply-To`, `reply@example.com`),
		]);
		expect(originator).toStrictEqual(
			new implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`alice`,
							`example.com`,
						),
					),
				),
				new replyTo_.ReplyTo(
					new addressSpecification_.address_.addressList_.AddressList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`reply`,
							`example.com`,
						),
					),
				),
				null,
			),
		);
		return;
	});
	await test(`throws when multiple Reply-To headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeOriginator(): void {
			computeOriginatorFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`From`, `alice@example.com`),
				new header_.HeaderOfMessage(`Reply-To`, `reply@example.com`),
				new header_.HeaderOfMessage(`Reply-To`, `reply2@example.com`),
			]);
		}).toThrow(`Multiple Reply-To headers are not allowed`);
		return;
	});
	return;
});
