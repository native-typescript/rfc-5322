import type {headers_} from "../../headers/module.ts";
import type {Message} from "../../Message.ts";
export class WithoutBodyMessage implements Message {
	public constructor(headers: headers_.HeadersOfMessage) {
		this.headers = headers;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-2.2
	 */
	public readonly headers: headers_.HeadersOfMessage;
	public serialize(): `${string}\r
` {
		const serializedHeadersOfThis: string = this.headers.serialize();
		const serializedThis: `${string}\r
` = `${serializedHeadersOfThis}\r
`;
		return serializedThis;
	}
}
