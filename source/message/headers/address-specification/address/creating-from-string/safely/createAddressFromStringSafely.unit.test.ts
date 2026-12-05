import {angleAddr_} from "../../../angle-addr/module.ts";
import {addrSpec_} from "../../addr-spec/module.ts";
import type {Address} from "../../Address.ts";
import {groupList_} from "../../group-list/module.ts";
import {group_} from "../../group/module.ts";
import {nameAddr_} from "../../name-addr/module.ts";
import {unsafely_} from "../unsafely/module.ts";
import {createAddressFromStringSafely} from "./createAddressFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createAddressFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`returns group with mailbox list`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null = createAddressFromStringSafely(
			`Friends: John Doe <john.doe@example.com>,jane.doe@example.com;`,
		);
		const expectedAddress: Address =
			new group_.implementations_.withGroupList_.WithGroupListGroup(
				`Friends`,
				new groupList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxGroupList(
					new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
						`John Doe`,
						new angleAddr_.AngleAddr(
							new addrSpec_.AddrSpec(`john.doe`, `example.com`),
						),
					),
					new addrSpec_.AddrSpec(`jane.doe`, `example.com`),
				),
			);
		expect(createdAddress).toStrictEqual(expectedAddress);
		return;
	});
	await test(`returns group without list`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null =
			createAddressFromStringSafely(`Team:;`);
		const expectedAddress: Address =
			new group_.implementations_.withoutGroupList_.WithoutGroupListGroup(
				`Team`,
			);
		expect(createdAddress).toStrictEqual(expectedAddress);
		return;
	});
	await test(`returns mailbox for addr-spec`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null =
			createAddressFromStringSafely(`alice@example.com`);
		const expectedAddress: Address = new addrSpec_.AddrSpec(
			`alice`,
			`example.com`,
		);
		expect(createdAddress).toStrictEqual(expectedAddress);
		return;
	});
	await test(`returns mailbox for name-addr`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null = createAddressFromStringSafely(
			`Bob <bob@example.com>`,
		);
		const expectedAddress: Address =
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Bob`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`bob`, `example.com`)),
			);
		expect(createdAddress).toStrictEqual(expectedAddress);
		return;
	});
	await test(`returns null for invalid input`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null =
			createAddressFromStringSafely(`not-an-address`);
		expect(createdAddress).toBeNull();
		return;
	});
	await test(`returns null for invalid group list`, async function executeTest(): Promise<void> {
		const createdAddress: Address | null = createAddressFromStringSafely(
			`Friends: not-a-mailbox;`,
		);
		expect(createdAddress).toBeNull();
		return;
	});
	await test(`unsafe throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateAddress(): void {
			unsafely_.createAddressFromStringUnsafely(`not-an-address`);
		}).toThrow(`Invalid address string.`);
		return;
	});
	await test(`unsafe returns address for valid input`, async function executeTest(): Promise<void> {
		const createdAddress: Address =
			unsafely_.createAddressFromStringUnsafely(`alice@example.com`);
		expect(createdAddress).toStrictEqual(
			new addrSpec_.AddrSpec(`alice`, `example.com`),
		);
		return;
	});
	return;
});
