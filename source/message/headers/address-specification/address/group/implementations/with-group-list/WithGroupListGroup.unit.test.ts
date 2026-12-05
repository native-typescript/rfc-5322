import {angleAddr_} from "../../../../angle-addr/module.ts";
import {addrSpec_} from "../../../addr-spec/module.ts";
import {groupList_} from "../../../group-list/module.ts";
import {nameAddr_} from "../../../name-addr/module.ts";
import {WithGroupListGroup} from "./WithGroupListGroup.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
import rfc2047 from "rfc2047";
await describe(`WithGroupListGroup`, async function executeTests(): Promise<void> {
	await test(`stringifies and iterates mailboxes`, async function executeTest(): Promise<void> {
		const group: WithGroupListGroup = new WithGroupListGroup(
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
		const expectedStringWithEncoding: string = `${rfc2047.encode(`Friends`)}:${group.groupList.serialize()};`;
		const expectedStringWithoutEncoding: string = `Friends:${group.groupList.stringify()};`;
		expect(group.serialize()).toBe(expectedStringWithEncoding);
		expect(group.stringify()).toBe(expectedStringWithoutEncoding);
		expect(Array.from(group.iterateMailboxes())).toStrictEqual([
			new nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`John Doe`,
				new angleAddr_.AngleAddr(
					new addrSpec_.AddrSpec(`john.doe`, `example.com`),
				),
			),
			new addrSpec_.AddrSpec(`jane.doe`, `example.com`),
		]);
		expect(Array.from(group.iterateAddrSpecs())).toStrictEqual([
			new addrSpec_.AddrSpec(`john.doe`, `example.com`),
			new addrSpec_.AddrSpec(`jane.doe`, `example.com`),
		]);
		return;
	});
	return;
});
