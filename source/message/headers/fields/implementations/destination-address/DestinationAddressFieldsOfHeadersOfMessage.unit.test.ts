import {addressSpecification_} from "../../../address-specification/module.ts";
import {header_} from "../../../header/module.ts";
import {bcc_} from "./bcc/module.ts";
import {cc_} from "./cc/module.ts";
import {computing_} from "./computing/module.ts";
import {DestinationAddressFieldsOfHeadersOfMessage} from "./DestinationAddressFieldsOfHeadersOfMessage.ts";
import {to_} from "./to/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`destination address field wrappers`, async function executeTests(): Promise<void> {
	await test(`Bcc Cc and To headerify correctly`, async function executeTest(): Promise<void> {
		const addressList: addressSpecification_.address_.addressList_.AddressList =
			new addressSpecification_.address_.addressList_.AddressList(
				new addressSpecification_.address_.addrSpec_.AddrSpec(
					`alice`,
					`example.com`,
				),
			);
		expect(new bcc_.Bcc(addressList).headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`Bcc`, `alice@example.com`),
		);
		expect(new cc_.Cc(addressList).headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`Cc`, `alice@example.com`),
		);
		expect(new to_.To(addressList).headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`To`, `alice@example.com`),
		);
		return;
	});
	await test(`DestinationAddressFieldsOfHeadersOfMessage headerify yields To Cc Bcc`, async function executeTest(): Promise<void> {
		const addressList: addressSpecification_.address_.addressList_.AddressList =
			new addressSpecification_.address_.addressList_.AddressList(
				new addressSpecification_.address_.addrSpec_.AddrSpec(
					`alice`,
					`example.com`,
				),
			);
		const fields: DestinationAddressFieldsOfHeadersOfMessage =
			new DestinationAddressFieldsOfHeadersOfMessage(
				new bcc_.Bcc(addressList),
				new cc_.Cc(addressList),
				new to_.To(addressList),
			);
		expect(Array.from(fields.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`To`, `alice@example.com`),
			new header_.HeaderOfMessage(`Cc`, `alice@example.com`),
			new header_.HeaderOfMessage(`Bcc`, `alice@example.com`),
		]);
		return;
	});
});
await describe(`computeDestinationAddressFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`throws on duplicate Bcc`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeDestinationAddressFields(): void {
			computing_.computeDestinationAddressFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Bcc`, `alice@example.com`),
				new header_.HeaderOfMessage(`Bcc`, `bob@example.com`),
			]);
		}).toThrow(`Multiple Bcc headers are not allowed.`);
		return;
	});
	await test(`throws on duplicate Cc`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeDestinationAddressFields(): void {
			computing_.computeDestinationAddressFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Cc`, `alice@example.com`),
				new header_.HeaderOfMessage(`Cc`, `bob@example.com`),
			]);
		}).toThrow(`Multiple Cc headers are not allowed.`);
		return;
	});
	await test(`computes all destination headers when present`, async function executeTest(): Promise<void> {
		const computed =
			computing_.computeDestinationAddressFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Bcc`, `alice@example.com`),
				new header_.HeaderOfMessage(`Cc`, `bob@example.com`),
				new header_.HeaderOfMessage(`To`, `carol@example.com`),
			]);
		expect(Array.from(computed.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`To`, `carol@example.com`),
			new header_.HeaderOfMessage(`Cc`, `bob@example.com`),
			new header_.HeaderOfMessage(`Bcc`, `alice@example.com`),
		]);
		return;
	});
});
