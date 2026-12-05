import {angleAddr_} from "../../../../angle-addr/module.ts";
import {addrSpec_} from "../../../addr-spec/module.ts";
import {groupList_} from "../../../group-list/module.ts";
import {nameAddr_} from "../../../name-addr/module.ts";
import type {Group} from "../../Group.ts";
import {implementations_} from "../../implementations/module.ts";
import {createGroupFromStringSafely} from "./createGroupFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
import rfc2047 from "rfc2047";
await describe(`createGroupFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`parses group with mailbox list`, async function executeTest(): Promise<void> {
		const createdGroup: Group | null = createGroupFromStringSafely(
			`Friends: John Doe <john.doe@example.com>,jane.doe@example.com;`,
		);
		const expectedGroup: Group =
			new implementations_.withGroupList_.WithGroupListGroup(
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
		expect(createdGroup).toStrictEqual(expectedGroup);
		return;
	});
	await test(`parses group without list`, async function executeTest(): Promise<void> {
		const createdGroup: Group | null = createGroupFromStringSafely(`Team:;`);
		const expectedGroup: Group =
			new implementations_.withoutGroupList_.WithoutGroupListGroup(`Team`);
		expect(createdGroup).toStrictEqual(expectedGroup);
		return;
	});
	await test(`decodes encoded display name`, async function executeTest(): Promise<void> {
		const encodedDisplayName: string = rfc2047.encode(`Jöhn Group`);
		const createdGroup: Group | null = createGroupFromStringSafely(
			`${encodedDisplayName}:;`,
		);
		const expectedGroup: Group =
			new implementations_.withoutGroupList_.WithoutGroupListGroup(
				`Jöhn Group`,
			);
		expect(createdGroup).toStrictEqual(expectedGroup);
		return;
	});
	await test(`returns null for invalid group`, async function executeTest(): Promise<void> {
		const createdGroup: Group | null =
			createGroupFromStringSafely(`not-a-group`);
		expect(createdGroup).toBeNull();
		return;
	});
	return;
});
