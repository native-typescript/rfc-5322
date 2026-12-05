import {angleAddr_} from "../../../../angle-addr/module.ts";
import {addrSpec_} from "../../../addr-spec/module.ts";
import {groupList_} from "../../../group-list/module.ts";
import {nameAddr_} from "../../../name-addr/module.ts";
import type {Group} from "../../Group.ts";
import {implementations_} from "../../implementations/module.ts";
import {createGroupFromStringUnsafely} from "./createGroupFromStringUnsafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createGroupFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`parses group with mailbox list`, async function executeTest(): Promise<void> {
		const createdGroup: Group = createGroupFromStringUnsafely(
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
	await test(`throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateGroup(): void {
			createGroupFromStringUnsafely(`not-a-group`);
		}).toThrow(`Invalid group string.`);
		return;
	});
	return;
});
