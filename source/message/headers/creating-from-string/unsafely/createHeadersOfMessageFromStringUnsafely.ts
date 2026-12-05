import {computingArrayOfHeaders_} from "../../computing-array-of-headers/module.ts";
import {field_} from "../../field/module.ts";
import {fields_} from "../../fields/module.ts";
import type {header_} from "../../header/module.ts";
import {HeadersOfMessage} from "../../HeadersOfMessage.ts";
export function createHeadersOfMessageFromStringUnsafely(
	string: string,
): HeadersOfMessage {
	const arrayOfHeaders: readonly header_.HeaderOfMessage[] =
		computingArrayOfHeaders_.computeArrayOfHeadersOfMessage(string);
	const headers: HeadersOfMessage = new HeadersOfMessage(
		fields_.implementations_.destinationAddress_.computing_.computeDestinationAddressFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		fields_.implementations_.identification_.computing_.computeIdentificationFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		fields_.implementations_.informational_.computing_.computeInformationalFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		fields_.implementations_.optional_.computing_.computeOptionalFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		field_.implementations_.origDate_.computing_.computeOrigDate(
			arrayOfHeaders,
		),
		fields_.implementations_.originator_.computing_.computeOriginatorFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		fields_.implementations_.resent_.computing_.computeResentFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
		fields_.implementations_.trace_.computing_.computeTraceFieldsOfHeadersOfMessage(
			arrayOfHeaders,
		),
	);
	return headers;
}
