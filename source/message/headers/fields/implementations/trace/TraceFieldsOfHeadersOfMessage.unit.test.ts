import {addressSpecification_} from "../../../address-specification/module.ts";
import {header_} from "../../../header/module.ts";
import {computing_} from "./computing/module.ts";
import {implementations_} from "./implementations/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`trace field wrappers`, async function executeTests(): Promise<void> {
	await test(`Received and Return headerify correctly`, async function executeTest(): Promise<void> {
		const received: implementations_.nonEmpty_.received_.Received =
			new implementations_.nonEmpty_.received_.Received(
				`from mx.example.org by mail.example.org`,
				new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
			);
		expect(received.headerify()).toStrictEqual(
			new header_.HeaderOfMessage(
				`Received`,
				`from mx.example.org by mail.example.org;Wed, 02 Oct 2002 13:00:00 GMT`,
			),
		);
		const returnPath: implementations_.nonEmpty_.returnPath_.Return =
			new implementations_.nonEmpty_.returnPath_.Return(
				new addressSpecification_.angleAddr_.AngleAddr(
					new addressSpecification_.address_.addrSpec_.AddrSpec(
						`sender`,
						`example.com`,
					),
				),
			);
		expect(returnPath.headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`Return-Path`, `<sender@example.com>`),
		);
		return;
	});
	await test(`NonEmptyTraceFieldsOfHeadersOfMessage headerify yields return path then received headers`, async function executeTest(): Promise<void> {
		const nonEmptyTrace =
			new implementations_.nonEmpty_.NonEmptyTraceFieldsOfHeadersOfMessage(
				new implementations_.nonEmpty_.returnPath_.Return(
					new addressSpecification_.angleAddr_.AngleAddr(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`sender`,
							`example.com`,
						),
					),
				),
				[
					new implementations_.nonEmpty_.received_.Received(
						`by mail.example.org`,
						new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
					),
				],
			);
		expect(Array.from(nonEmptyTrace.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`Return-Path`, `<sender@example.com>`),
			new header_.HeaderOfMessage(
				`Received`,
				`by mail.example.org;Wed, 02 Oct 2002 13:00:00 GMT`,
			),
		]);
		return;
	});
});
await describe(`computeTraceFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty trace fields for no trace headers`, async function executeTest(): Promise<void> {
		expect(computing_.computeTraceFieldsOfHeadersOfMessage([])).toStrictEqual(
			new implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
		);
		return;
	});
	await test(`throws when Return-Path appears without Received`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeTrace(): void {
			computing_.computeTraceFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Return-Path`, `<sender@example.com>`),
			]);
		}).toThrow(
			`A Received header is required when Return-Path header is present.`,
		);
		return;
	});
	await test(`throws when multiple Return-Path headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeTrace(): void {
			computing_.computeTraceFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Return-Path`, `<sender@example.com>`),
				new header_.HeaderOfMessage(`Return-Path`, `<sender2@example.com>`),
				new header_.HeaderOfMessage(
					`Received`,
					`from a; Wed, 2 Oct 2002 13:00:00 GMT`,
				),
			]);
		}).toThrow(`Multiple Return-Path headers are not allowed.`);
		return;
	});
	await test(`throws for invalid received format without semicolon`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeTrace(): void {
			computing_.computeTraceFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Received`, `from mx.example.org`),
			]);
		}).toThrow(`Invalid Received header format.`);
		return;
	});
	await test(`throws for invalid received format with empty parts`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeTrace(): void {
			computing_.computeTraceFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Received`, ` ; `),
			]);
		}).toThrow(`Invalid Received header format.`);
		return;
	});
	await test(`computes non-empty trace fields from return-path and received headers`, async function executeTest(): Promise<void> {
		const computed = computing_.computeTraceFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Return-Path`, `<sender@example.com>`),
			new header_.HeaderOfMessage(
				`Received`,
				`from mx1; Wed, 2 Oct 2002 13:00:00 GMT`,
			),
			new header_.HeaderOfMessage(
				`Received`,
				`from mx2; Thu, 3 Oct 2002 13:00:00 GMT`,
			),
		]);
		expect(computed).toStrictEqual(
			new implementations_.nonEmpty_.NonEmptyTraceFieldsOfHeadersOfMessage(
				new implementations_.nonEmpty_.returnPath_.Return(
					new addressSpecification_.angleAddr_.AngleAddr(
						new addressSpecification_.address_.addrSpec_.AddrSpec(
							`sender`,
							`example.com`,
						),
					),
				),
				[
					new implementations_.nonEmpty_.received_.Received(
						`from mx1`,
						new Date(`Wed, 2 Oct 2002 13:00:00 GMT`),
					),
					new implementations_.nonEmpty_.received_.Received(
						`from mx2`,
						new Date(`Thu, 3 Oct 2002 13:00:00 GMT`),
					),
				],
			),
		);
		return;
	});
});
