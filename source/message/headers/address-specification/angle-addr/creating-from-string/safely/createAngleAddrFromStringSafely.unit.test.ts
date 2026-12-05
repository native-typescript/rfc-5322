import {address_} from "../../../address/module.ts";
import {AngleAddr} from "../../AngleAddr.ts";
import {unsafely_} from "../unsafely/module.ts";
import {createAngleAddrFromStringSafely} from "./createAngleAddrFromStringSafely.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`createAngleAddrFromStringSafely`, async function executeTests(): Promise<void> {
	await test(`createFromStringSafely parses angle-addr`, async function executeTest(): Promise<void> {
		const createdAngleAddr: AngleAddr | null =
			createAngleAddrFromStringSafely(`<john@example.com>`);
		const expectedAngleAddr = new AngleAddr(
			new address_.addrSpec_.AddrSpec(`john`, `example.com`),
		);
		expect(createdAngleAddr).toStrictEqual(expectedAngleAddr);
		return;
	});
	await test(`createFromStringSafely returns null for invalid input`, async function executeTest(): Promise<void> {
		const createdAngleAddr: AngleAddr | null =
			createAngleAddrFromStringSafely(`john@example.com`);
		expect(createdAngleAddr).toBeNull();
		return;
	});
	await test(`createFromStringSafely returns null for invalid addr-spec`, async function executeTest(): Promise<void> {
		const createdAngleAddr: AngleAddr | null =
			createAngleAddrFromStringSafely(`<invalid>`);
		expect(createdAngleAddr).toBeNull();
		return;
	});
	await test(`createFromStringUnsafely throws for invalid input`, async function executeTest(): Promise<void> {
		expect(function attemptToCreateAngleAddr(): void {
			unsafely_.createAngleAddrFromStringUnsafely(`john@example.com`);
		}).toThrow(`Invalid angle-addr string.`);
		return;
	});
	return;
});
