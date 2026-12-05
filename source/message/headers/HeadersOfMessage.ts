import type {serializable_} from "../serializable/module.ts";
import type {field_} from "./field/module.ts";
import type {fields_} from "./fields/module.ts";
import type {header_} from "./header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-2.2
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6
 */
export class HeadersOfMessage implements serializable_.Serializable {
	public constructor(
		destinationAddress: fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage,
		identification: fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage,
		informational: fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage,
		optional: fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage,
		originationDate: field_.implementations_.origDate_.OrigDate,
		originator: fields_.implementations_.originator_.supported_.SupportedOriginatorFieldsOfHeadersOfMessage,
		resent: fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage,
		trace: fields_.implementations_.trace_.supported_.SupportedTraceFieldsOfHeadersOfMessage,
	) {
		this.destinationAddress = destinationAddress;
		this.identification = identification;
		this.informational = informational;
		this.optional = optional;
		this.originationDate = originationDate;
		this.originator = originator;
		this.resent = resent;
		this.trace = trace;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.3
	 */
	public readonly destinationAddress: fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.4
	 */
	public readonly identification: fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.5
	 */
	public readonly informational: fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.8
	 */
	public readonly optional: fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.1
	 */
	public readonly originationDate: field_.implementations_.origDate_.OrigDate;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.2
	 */
	public readonly originator: fields_.implementations_.originator_.supported_.SupportedOriginatorFieldsOfHeadersOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.6
	 */
	public readonly resent: fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage;
	public serialize(): string {
		const arrayOfHeaders: readonly header_.HeaderOfMessage[] = [
			...this.destinationAddress.headerify(),
			...this.identification.headerify(),
			...this.informational.headerify(),
			...this.optional.headerify(),
			this.originationDate.headerify(),
			...this.originator.headerify(),
			...this.resent.headerify(),
			...this.trace.headerify(),
		];
		const serializedThis: string = arrayOfHeaders
			.map<string>(function serializeHeader(
				header: header_.HeaderOfMessage,
			): string {
				const serializedHeader = `${header.serialize()}\r
`;
				return serializedHeader;
			})
			.join(``);
		return serializedThis;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.7
	 */
	public readonly trace: fields_.implementations_.trace_.supported_.SupportedTraceFieldsOfHeadersOfMessage;
}
