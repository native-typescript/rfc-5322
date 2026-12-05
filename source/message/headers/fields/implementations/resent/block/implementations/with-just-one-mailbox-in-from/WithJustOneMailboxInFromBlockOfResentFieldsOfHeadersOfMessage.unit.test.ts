import {addressSpecification_} from "../../../../../../address-specification/module.ts";
import {header_} from "../../../../../../header/module.ts";
import {msgId_} from "../../../../../../msg-id/module.ts";
import {WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage} from "./WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`headerify yields all provided resent headers in expected order`, async function executeTest(): Promise<void> {
		const block =
			new WithJustOneMailboxInFromBlockOfResentFieldsOfHeadersOfMessage(
				new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
				new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`from`,
						`example.com`,
					),
				),
				new msgId_.MsgId(`message`, `example.com`),
				new addressSpecification_.address_.addrSpec_.AddrSpec(
					`sender`,
					`example.com`,
				),
				new addressSpecification_.address_.addressList_.AddressList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`to`,
						`example.com`,
					),
				),
				new addressSpecification_.address_.addressList_.AddressList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`cc`,
						`example.com`,
					),
				),
				new addressSpecification_.address_.addressList_.AddressList(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`bcc`,
						`example.com`,
					),
				),
			);
		expect(Array.from(block.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(
				`Resent-Date`,
				`Wed, 02 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(`Resent-From`, `from@example.com`),
			new header_.HeaderOfMessage(`Resent-Bcc`, `bcc@example.com`),
			new header_.HeaderOfMessage(`Resent-Cc`, `cc@example.com`),
			new header_.HeaderOfMessage(`Resent-Message-ID`, `<message@example.com>`),
			new header_.HeaderOfMessage(`Resent-Sender`, `sender@example.com`),
			new header_.HeaderOfMessage(`Resent-To`, `to@example.com`),
		]);
		return;
	});
});
