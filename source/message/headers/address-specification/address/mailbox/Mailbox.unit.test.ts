import {angleAddr_} from "../../angle-addr/module.ts";
import {addrSpec_} from "../addr-spec/module.ts";
import {nameAddr_} from "../name-addr/module.ts";
import {creatingFromString_} from "./creating-from-string/module.ts";
import type {Mailbox} from "./Mailbox.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createMailboxFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringUnsafely throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateMailbox(): void {
			creatingFromString_.unsafely_.createMailboxFromStringUnsafely(
				`not-a-mailbox`,
			);
		}).toThrow(`Invalid mailbox string.`);
		return;
	});
	await test(`createFromStringUnsafely returns mailbox for valid input`, async function executeTest(): Promise<void> {
		const createdMailbox: Mailbox =
			creatingFromString_.unsafely_.createMailboxFromStringUnsafely(
				`alice@example.com`,
			);
		const expectedMailbox: Mailbox = new addrSpec_.AddrSpec(
			`alice`,
			`example.com`,
		);
		expect(createdMailbox).toStrictEqual(expectedMailbox);
		return;
	});
	return;
});
await describe(`createMailboxFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`returns null for invalid input`, async function executeTest(): Promise<void> {
		expect(
			creatingFromString_.safely_.createMailboxFromStringSafely(
				`not-a-mailbox`,
			),
		).toBeNull();
		return;
	});
	await test(`returns addr-spec for mailbox without display name`, async function executeTest(): Promise<void> {
		const createdMailbox: Mailbox | null =
			creatingFromString_.safely_.createMailboxFromStringSafely(
				`alice@example.com`,
			);
		const expectedMailbox: Mailbox = new addrSpec_.AddrSpec(
			`alice`,
			`example.com`,
		);
		expect(createdMailbox).toStrictEqual(expectedMailbox);
		return;
	});
	await test(`returns name-addr for mailbox with display name`, async function executeTest(): Promise<void> {
		const createdMailbox: Mailbox | null =
			creatingFromString_.safely_.createMailboxFromStringSafely(
				`Bob <bob@example.com>`,
			);
		const expectedMailbox: Mailbox =
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Bob`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`bob`, `example.com`)),
			);
		expect(createdMailbox).toStrictEqual(expectedMailbox);
		return;
	});
	return;
});
