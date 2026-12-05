import type {headers_} from "../../headers/module.ts";
import type {Message} from "../../Message.ts";
import type {body_} from "./body/module.ts";
export class WithBodyMessage implements Message {
	public constructor(
		headers: headers_.HeadersOfMessage,
		body: body_.BodyOfMessage,
	) {
		this.body = body;
		this.headers = headers;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-2.3
	 */
	public readonly body: body_.BodyOfMessage;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-2.2
	 */
	public readonly headers: headers_.HeadersOfMessage;
	public serialize(): `${string}\r
${string}` {
		const serializedHeadersOfThis: string = this.headers.serialize();
		const serializedThis: `${string}\r
${string}` = `${serializedHeadersOfThis}\r
${this.body}`;
		return serializedThis;
	}
}
