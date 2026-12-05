import {angleAddr_} from "../../angle-addr/module.ts";
import {addrSpec_} from "../addr-spec/module.ts";
import {groupList_} from "../group-list/module.ts";
import {group_} from "../group/module.ts";
import {nameAddr_} from "../name-addr/module.ts";
import {AddressList} from "./AddressList.ts";
import {creatingFromString_} from "./creating-from-string/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
import rfc2047 from "rfc2047";
await describe(`AddressList`, async function executeTests(): Promise<void> {
	await test(`iterateAddrSpecs yields addr specs in order`, async function executeTest(): Promise<void> {
		const addressList = new AddressList(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new group_.implementations_.withGroupList_.WithGroupListGroup(
				`Team`,
				new groupList_.implementations_.withJustOneMailbox_.WithJustOneMailboxGroupList(
					new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
						`Bob`,
						new angleAddr_.AngleAddr(
							new addrSpec_.AddrSpec(`bob`, `example.com`),
						),
					),
				),
			),
		);
		expect(Array.from(addressList.iterateAddrSpecs())).toStrictEqual([
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new addrSpec_.AddrSpec(`bob`, `example.com`),
		]);
		return;
	});
	await test(`iterateMailboxes yields mailboxes in order`, async function executeTest(): Promise<void> {
		const addressList = new AddressList(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new group_.implementations_.withGroupList_.WithGroupListGroup(
				`Team`,
				new groupList_.implementations_.withJustOneMailbox_.WithJustOneMailboxGroupList(
					new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
						`Bob`,
						new angleAddr_.AngleAddr(
							new addrSpec_.AddrSpec(`bob`, `example.com`),
						),
					),
				),
			),
		);
		expect(Array.from(addressList.iterateMailboxes())).toStrictEqual([
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Bob`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`bob`, `example.com`)),
			),
		]);
		return;
	});
	await test(`append returns a new address list with extra item`, async function executeTest(): Promise<void> {
		const sourceAddressList: AddressList = new AddressList(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
		);
		const appendedAddressList: AddressList = sourceAddressList.append(
			new addrSpec_.AddrSpec(`bob`, `example.com`),
		);
		expect(appendedAddressList).toStrictEqual(
			new AddressList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
				new addrSpec_.AddrSpec(`bob`, `example.com`),
			),
		);
		return;
	});
	await test(`serialize joins addresses with comma`, async function executeTest(): Promise<void> {
		const addressList = new AddressList(
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Jöhn Doe`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`john`, `example.com`)),
			),
			new addrSpec_.AddrSpec(`alice`, `example.com`),
		);
		const expectedString = `${rfc2047.encode(`Jöhn Doe`)}<john@example.com>,alice@example.com`;
		expect(addressList.serialize()).toStrictEqual(expectedString);
		return;
	});
	await test(`stringify joins addresses with comma`, async function executeTest(): Promise<void> {
		const addressList = new AddressList(
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Jöhn Doe`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`john`, `example.com`)),
			),
			new addrSpec_.AddrSpec(`alice`, `example.com`),
		);
		const expectedString = `Jöhn Doe<john@example.com>,alice@example.com`;
		expect(addressList.stringify()).toStrictEqual(expectedString);
		return;
	});
	await test(`createFromStringSafely returns null for invalid input`, async function executeTest(): Promise<void> {
		const createdAddressList: AddressList | null =
			creatingFromString_.safely_.createAddressListFromStringSafely(
				`not-an-address`,
			);
		expect(createdAddressList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null for empty input`, async function executeTest(): Promise<void> {
		const createdAddressList: AddressList | null =
			creatingFromString_.safely_.createAddressListFromStringSafely(``);
		expect(createdAddressList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null for invalid trailing address`, async function executeTest(): Promise<void> {
		const createdAddressList: AddressList | null =
			creatingFromString_.safely_.createAddressListFromStringSafely(
				`alice@example.com,not-an-address`,
			);
		expect(createdAddressList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns address-list for valid input`, async function executeTest(): Promise<void> {
		const createdAddressList: AddressList | null =
			creatingFromString_.safely_.createAddressListFromStringSafely(
				`alice@example.com,Bob <bob@example.com>`,
			);
		const expectedAddressList: AddressList = new AddressList(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Bob`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`bob`, `example.com`)),
			),
		);
		expect(createdAddressList).toStrictEqual(expectedAddressList);
		return;
	});
	await test(`createFromStringUnsafely throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateAddressListFromString(): void {
			creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
				`not-an-address`,
			);
		}).toThrow(`Invalid address-list format`);
		return;
	});
	await test(`createFromStringUnsafely returns address-list for valid input`, async function executeTest(): Promise<void> {
		const createdAddressList: AddressList =
			creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
				`alice@example.com,Bob <bob@example.com>`,
			);
		const expectedAddressList: AddressList = new AddressList(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Bob`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`bob`, `example.com`)),
			),
		);
		expect(createdAddressList).toStrictEqual(expectedAddressList);
		return;
	});
	return;
});
