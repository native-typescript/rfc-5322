import {addrSpec_} from "../../../addr-spec/module.ts";
import {implementations_} from "../../implementations/module.ts";
import type {supported_} from "../../supported/module.ts";
import {unsafely_} from "../unsafely/module.ts";
import {createGroupListFromStringSafely} from "./createGroupListFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createGroupListFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringSafely parses a single mailbox`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(`alice@example.com`);
		const expectedGroupList =
			new implementations_.withJustOneMailbox_.WithJustOneMailboxGroupList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
			);
		expect(createdGroupList).toStrictEqual(expectedGroupList);
		return;
	});
	await test(`createFromStringSafely parses multiple mailboxes`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(
				`alice@example.com,bob@example.com,carol@example.com`,
			);
		const expectedGroupList: implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxGroupList =
			new implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxGroupList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
				new addrSpec_.AddrSpec(`bob`, `example.com`),
				new addrSpec_.AddrSpec(`carol`, `example.com`),
			);
		expect(createdGroupList).toStrictEqual(expectedGroupList);
		return;
	});
	await test(`createFromStringSafely returns null for empty input`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(``);
		expect(createdGroupList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null when second mailbox is invalid`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(`alice@example.com,not-a-mailbox`);
		expect(createdGroupList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null when later mailbox is invalid`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(
				`alice@example.com,bob@example.com,not-a-mailbox`,
			);
		expect(createdGroupList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null when first mailbox is invalid`, async function executeTest(): Promise<void> {
		const createdGroupList: null | supported_.SupportedGroupList =
			createGroupListFromStringSafely(`,alice@example.com`);
		expect(createdGroupList).toBeNull();
		return;
	});
	return;
});
await describe(`createGroupListFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringUnsafely throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateGroupList(): void {
			unsafely_.createGroupListFromStringUnsafely(`not-a-mailbox`);
		}).toThrow(`Invalid group-list format.`);
		return;
	});
	await test(`createFromStringUnsafely returns mailbox list for valid input`, async function executeTest(): Promise<void> {
		const createdGroupList: supported_.SupportedGroupList =
			unsafely_.createGroupListFromStringUnsafely(
				`alice@example.com,bob@example.com`,
			);
		const expectedGroupList: supported_.SupportedGroupList =
			new implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxGroupList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
				new addrSpec_.AddrSpec(`bob`, `example.com`),
			);
		expect(createdGroupList).toStrictEqual(expectedGroupList);
		return;
	});
	await test(`createFromStringUnsafely throws for empty input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateGroupList(): void {
			unsafely_.createGroupListFromStringUnsafely(``);
		}).toThrow(`Invalid group-list format.`);
		return;
	});
	return;
});
