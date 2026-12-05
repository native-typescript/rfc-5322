import {headers_} from "../../headers/module.ts";
import {WithoutBodyMessage} from "./WithoutBodyMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`WithoutBodyMessage`, async function executeTests(): Promise<void> {
	await test(`constructor assigns headers`, async function executeTest(): Promise<void> {
		const headersOfMessage: headers_.HeadersOfMessage =
			new headers_.HeadersOfMessage(
				new headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
				new headers_.field_.implementations_.origDate_.OrigDate(
					new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
				),
				new headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
					new headers_.fields_.implementations_.originator_.from_.From(
						new headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
							new headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
								`alice`,
								`example.com`,
							),
						),
					),
					null,
					null,
				),
				new headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
				new headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
			);
		const message: WithoutBodyMessage = new WithoutBodyMessage(
			headersOfMessage,
		);
		expect(message.headers).toBe(headersOfMessage);
		return;
	});
	await test(`serialize returns headers with trailing CRLF`, async function executeTest(): Promise<void> {
		const headersOfMessage: headers_.HeadersOfMessage =
			new headers_.HeadersOfMessage(
				new headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
					null,
					null,
					null,
				),
				new headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
				new headers_.field_.implementations_.origDate_.OrigDate(
					new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
				),
				new headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
					new headers_.fields_.implementations_.originator_.from_.From(
						new headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
							new headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
								`alice`,
								`example.com`,
							),
						),
					),
					null,
					null,
				),
				new headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
				new headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
			);
		const message: WithoutBodyMessage = new WithoutBodyMessage(
			headersOfMessage,
		);
		const expectedSerializedMessage: `${string}\r
` = `${headersOfMessage.serialize()}\r
`;
		const actualSerializedMessage: `${string}\r
` = message.serialize();
		expect(actualSerializedMessage).toBe(expectedSerializedMessage);
		return;
	});
	return;
});
