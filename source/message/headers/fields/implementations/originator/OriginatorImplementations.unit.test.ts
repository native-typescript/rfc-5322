import {addressSpecification_} from "../../../address-specification/module.ts";
import {header_} from "../../../header/module.ts";
import {from_} from "./from/module.ts";
import {implementations_} from "./implementations/module.ts";
import {replyTo_} from "./reply-to/module.ts";
import {sender_} from "./sender/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`originator field wrappers`, async function executeTests(): Promise<void> {
	await test(`From ReplyTo Sender headerify correctly`, async function executeTest(): Promise<void> {
		expect(
			new from_.From(
				new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`from`,
						`example.com`,
					),
				),
			).headerify(),
		).toStrictEqual(new header_.HeaderOfMessage(`From`, `from@example.com`));
		expect(
			new replyTo_.ReplyTo(
				new addressSpecification_.address_.addressList_.AddressList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`reply`,
						`example.com`,
					),
				),
			).headerify(),
		).toStrictEqual(
			new header_.HeaderOfMessage(`Reply-To`, `reply@example.com`),
		);
		expect(
			new sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>(
				new addressSpecification_.address_.addrSpec_.AddrSpec(
					`sender`,
					`example.com`,
				),
			).headerify(),
		).toStrictEqual(
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		);
		return;
	});
	await test(`WithJustOneMailbox... headerify yields from then optional reply-to and sender`, async function executeTest(): Promise<void> {
		const fields =
			new implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`from`,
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
				new sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`sender`,
						`example.com`,
					),
				),
			);
		expect(Array.from(fields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`From`, `from@example.com`),
			new header_.HeaderOfMessage(`Reply-To`, `reply@example.com`),
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		]);
		return;
	});
	await test(`WithMoreThanOneMailbox... headerify always yields sender`, async function executeTest(): Promise<void> {
		const fields =
			new implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`from1`,
							`example.com`,
						),
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`from2`,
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
			);
		expect(Array.from(fields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(
				`From`,
				`from1@example.com,from2@example.com`,
			),
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		]);
		return;
	});
	await test(`WithMoreThanOneMailbox... includes reply-to when provided`, async function executeTest(): Promise<void> {
		const fields =
			new implementations_.withMoreThanOneMailboxInFrom_.WithMoreThanOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`from1`,
							`example.com`,
						),
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`from2`,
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
				new sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`sender`,
						`example.com`,
					),
				),
			);
		expect(Array.from(fields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(
				`From`,
				`from1@example.com,from2@example.com`,
			),
			new header_.HeaderOfMessage(`Reply-To`, `reply@example.com`),
			new header_.HeaderOfMessage(`Sender`, `sender@example.com`),
		]);
		return;
	});
});
