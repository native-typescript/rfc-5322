import {addrSpec_} from "../../../addr-spec/module.ts";
import {implementations_} from "../../implementations/module.ts";
import type {supported_} from "../../supported/module.ts";
import {unsafely_} from "../unsafely/module.ts";
import {createMailboxListFromStringSafely} from "./createMailboxListFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createMailboxListFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringSafely parses a single mailbox`, async function executeTest(): Promise<void> {
		const createdMailboxList: null | supported_.SupportedMailboxList =
			createMailboxListFromStringSafely(`alice@example.com`);
		const expectedMailboxList =
			new implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
			);
		expect(createdMailboxList).toStrictEqual(expectedMailboxList);
		return;
	});
	await test(`createFromStringSafely parses multiple mailboxes`, async function executeTest(): Promise<void> {
		const createdMailboxList: null | supported_.SupportedMailboxList =
			createMailboxListFromStringSafely(
				`alice@example.com,bob@example.com,carol@example.com`,
			);
		const expectedMailboxList: implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList =
			new implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
				new addrSpec_.AddrSpec(`bob`, `example.com`),
				new addrSpec_.AddrSpec(`carol`, `example.com`),
			);
		expect(createdMailboxList).toStrictEqual(expectedMailboxList);
		return;
	});
	await test(`createFromStringSafely returns null for empty input`, async function executeTest(): Promise<void> {
		const createdMailboxList: null | supported_.SupportedMailboxList =
			createMailboxListFromStringSafely(``);
		expect(createdMailboxList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null for invalid later mailbox`, async function executeTest(): Promise<void> {
		const createdMailboxList: null | supported_.SupportedMailboxList =
			createMailboxListFromStringSafely(
				`alice@example.com,bob@example.com,not-a-mailbox`,
			);
		expect(createdMailboxList).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null when first mailbox is invalid`, async function executeTest(): Promise<void> {
		const createdMailboxList: null | supported_.SupportedMailboxList =
			createMailboxListFromStringSafely(`,alice@example.com`);
		expect(createdMailboxList).toBeNull();
		return;
	});
	return;
});
await describe(`createMailboxListFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringUnsafely throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateMailboxListFromString(): void {
			unsafely_.createMailboxListFromStringUnsafely(`not-a-mailbox`);
		}).toThrow(`Invalid mailbox-list format`);
		return;
	});
	await test(`createFromStringUnsafely returns mailbox list for valid input`, async function executeTest(): Promise<void> {
		const createdMailboxList: supported_.SupportedMailboxList =
			unsafely_.createMailboxListFromStringUnsafely(
				`alice@example.com,bob@example.com`,
			);
		const expectedMailboxList: supported_.SupportedMailboxList =
			new implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
				new addrSpec_.AddrSpec(`alice`, `example.com`),
				new addrSpec_.AddrSpec(`bob`, `example.com`),
			);
		expect(createdMailboxList).toStrictEqual(expectedMailboxList);
		return;
	});
	await test(`createFromStringUnsafely throws for empty input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateMailboxListFromString(): void {
			unsafely_.createMailboxListFromStringUnsafely(``);
		}).toThrow(`Invalid mailbox-list format`);
		return;
	});
	return;
});
