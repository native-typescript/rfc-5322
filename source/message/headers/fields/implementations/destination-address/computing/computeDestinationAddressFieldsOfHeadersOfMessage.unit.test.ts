import {addressSpecification_} from "../../../../address-specification/module.ts";
import {header_} from "../../../../header/module.ts";
import {DestinationAddressFieldsOfHeadersOfMessage} from "../DestinationAddressFieldsOfHeadersOfMessage.ts";
import {to_} from "../to/module.ts";
import {computeDestinationAddressFieldsOfHeadersOfMessage} from "./computeDestinationAddressFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`computeDestinationAddressFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty object when To is missing`, async function executeTest(): Promise<void> {
		const destinationAddress: DestinationAddressFieldsOfHeadersOfMessage =
			computeDestinationAddressFieldsOfHeadersOfMessage([]);
		expect(destinationAddress).toStrictEqual(
			new DestinationAddressFieldsOfHeadersOfMessage(null, null, null),
		);
		return;
	});
	await test(`returns destination address for a single To header`, async function executeTest(): Promise<void> {
		const destinationAddress: DestinationAddressFieldsOfHeadersOfMessage =
			computeDestinationAddressFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`To`, `alice@example.com`),
			]);
		const expectedAddressList: addressSpecification_.address_.addressList_.AddressList =
			new addressSpecification_.address_.addressList_.AddressList(
				new addressSpecification_.address_.addrSpec_.AddrSpec(
					`alice`,
					`example.com`,
				),
			);
		expect(destinationAddress).toStrictEqual(
			new DestinationAddressFieldsOfHeadersOfMessage(
				null,
				null,
				new to_.To(expectedAddressList),
			),
		);
		return;
	});
	await test(`throws when multiple To headers are provided`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeDestinationAddress(): void {
			computeDestinationAddressFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`To`, `a@example.com`),
				new header_.HeaderOfMessage(`To`, `b@example.com`),
			]);
		}).toThrow(`Multiple To headers are not allowed.`);
		return;
	});
	return;
});
