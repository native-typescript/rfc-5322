import {angleAddr_} from "../../../../angle-addr/module.ts";
import {addrSpec_} from "../../../addr-spec/module.ts";
import {implementations_} from "../../implementations/module.ts";
import type {NameAddr} from "../../NameAddr.ts";
import {unsafely_} from "../unsafely/module.ts";
import {createNameAddrFromStringSafely} from "./createNameAddrFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createNameAddrFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`returns null when string has no angle-addr`, async function executeTest(): Promise<void> {
		expect(createNameAddrFromStringSafely(`john@example.com`)).toBeNull();
		return;
	});
	await test(`parses name-addr without display name`, async function executeTest(): Promise<void> {
		const createdNameAddr: NameAddr | null =
			createNameAddrFromStringSafely(`<john@example.com>`);
		expect(createdNameAddr).toStrictEqual(
			new implementations_.withoutDisplayName_.WithoutDisplayNameNameAddr(
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`john`, `example.com`)),
			),
		);
		return;
	});
	await test(`parses and decodes display name`, async function executeTest(): Promise<void> {
		const createdNameAddr: NameAddr | null = createNameAddrFromStringSafely(
			`=?UTF-8?B?SsO2aG4=?= <john@example.com>`,
		);
		expect(createdNameAddr).toStrictEqual(
			new implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`Jöhn`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`john`, `example.com`)),
			),
		);
		return;
	});
});
await describe(`createNameAddrFromStringUnsafely`, async function executeTests(): Promise<void> {
	await test(`throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateNameAddr(): void {
			unsafely_.createNameAddrFromStringUnsafely(`john@example.com`);
		}).toThrow(`Invalid name-addr string.`);
		return;
	});
	await test(`returns name-addr for valid input`, async function executeTest(): Promise<void> {
		const createdNameAddr: NameAddr =
			unsafely_.createNameAddrFromStringUnsafely(`John <john@example.com>`);
		expect(createdNameAddr).toStrictEqual(
			new implementations_.withDisplayName_.WithDisplayNameNameAddr(
				`John`,
				new angleAddr_.AngleAddr(new addrSpec_.AddrSpec(`john`, `example.com`)),
			),
		);
		return;
	});
});
