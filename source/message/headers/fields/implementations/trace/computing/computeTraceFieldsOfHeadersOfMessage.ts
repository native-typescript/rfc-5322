import {addressSpecification_} from "../../../../address-specification/module.ts";
import type {header_} from "../../../../header/module.ts";
import {implementations_} from "../implementations/module.ts";
import type {supported_} from "../supported/module.ts";
export function computeTraceFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): supported_.SupportedTraceFieldsOfHeadersOfMessage {
	let receiveds:
		| [
				implementations_.nonEmpty_.received_.Received,
				...(readonly implementations_.nonEmpty_.received_.Received[]),
		  ]
		| null = null;
	let return_: implementations_.nonEmpty_.returnPath_.Return | null = null;
	for (const header of headers) {
		switch (header.name) {
			case `Return-Path`: {
				if (return_ === null) {
					const pathOfReturn: implementations_.nonEmpty_.returnPath_.path_.Path =
						addressSpecification_.angleAddr_.creatingFromString_.unsafely_.createAngleAddrFromStringUnsafely(
							header.value,
						);
					return_ = new implementations_.nonEmpty_.returnPath_.Return(
						pathOfReturn,
					);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Return-Path headers are not allowed.`,
					);
					throw error;
				}
			}
			case `Received`: {
				const indexOfLastSemicolon: number = header.value.lastIndexOf(`;`);
				if (indexOfLastSemicolon >= 1) {
					const receivedToken: string = header.value
						.slice(0, indexOfLastSemicolon)
						.trim();
					const dateText: string = header.value
						.slice(indexOfLastSemicolon + 1)
						.trim();
					if (receivedToken.length === 0 || dateText.length === 0) {
						const error: Error = new Error(`Invalid Received header format.`);
						throw error;
					} else {
						const dateOfReceived: Date = new Date(dateText);
						const received: implementations_.nonEmpty_.received_.Received =
							new implementations_.nonEmpty_.received_.Received(
								receivedToken,
								dateOfReceived,
							);
						if (receiveds === null) {
							receiveds = [received];
							continue;
						} else {
							receiveds.push(received);
							continue;
						}
					}
				} else {
					const error: Error = new Error(`Invalid Received header format.`);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	if (receiveds === null) {
		if (return_ === null) {
			const traceFields: implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage =
				new implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage();
			return traceFields;
		} else {
			const error: Error = new Error(
				`A Received header is required when Return-Path header is present.`,
			);
			throw error;
		}
	} else {
		const traceFields: implementations_.nonEmpty_.NonEmptyTraceFieldsOfHeadersOfMessage =
			new implementations_.nonEmpty_.NonEmptyTraceFieldsOfHeadersOfMessage(
				return_,
				receiveds,
			);
		return traceFields;
	}
}
