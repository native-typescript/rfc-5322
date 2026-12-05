import {addressSpecification_} from "../../address-specification/module.ts";
import {field_} from "../../field/module.ts";
import {fields_} from "../../fields/module.ts";
import {header_} from "../../header/module.ts";
import {HeadersOfMessage} from "../../HeadersOfMessage.ts";
import {msgId_} from "../../msg-id/module.ts";
import {createHeadersOfMessageFromStringUnsafely} from "./createHeadersOfMessageFromStringUnsafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createHeadersOfMessageFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`parses required headers and optional headers`, async function executeTest(): Promise<void> {
		const headersString = `${[
			`Date: Wed, 2 Oct 2002 13:00:00 GMT`,
			`From: Alice <alice@example.com>`,
			`To: Bob <bob@example.com>`,
			`Subject: Test`,
			`Message-ID: <left@right>`,
			`X-Custom: CustomValue`,
		].join(`\r\n`)}\r\n`;
		const createdHeaders: HeadersOfMessage =
			createHeadersOfMessageFromStringUnsafely(headersString);
		const expectedHeaders: HeadersOfMessage = new HeadersOfMessage(
			new fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
				null,
				null,
				new fields_.implementations_.destinationAddress_.to_.To(
					new addressSpecification_.address_.addressList_.AddressList(
						new addressSpecification_.address_.nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
							`Bob`,
							new addressSpecification_.angleAddr_.AngleAddr(
								new addressSpecification_.address_.addrSpec_.AddrSpec(
									`bob`,
									`example.com`,
								),
							),
						),
					),
				),
			),
			new fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
				null,
				new fields_.implementations_.identification_.messageId_.MessageId(
					new msgId_.MsgId(`left`, `right`),
				),
				null,
			),
			new fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
				null,
				null,
				new fields_.implementations_.informational_.subject_.Subject(`Test`),
			),
			new fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(
				new header_.HeaderOfMessage(`X-Custom`, `CustomValue`),
			),
			new field_.implementations_.origDate_.OrigDate(
				new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
			),
			new fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
				new fields_.implementations_.originator_.from_.From(
					new addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
						new addressSpecification_.address_.nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
							`Alice`,
							new addressSpecification_.angleAddr_.AngleAddr(
								new addressSpecification_.address_.addrSpec_.AddrSpec(
									`alice`,
									`example.com`,
								),
							),
						),
					),
				),
				null,
				null,
			),
			new fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
			new fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
		);
		expect(createdHeaders).toStrictEqual(expectedHeaders);
		return;
	});
	return;
});
