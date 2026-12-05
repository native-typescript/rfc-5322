import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.5
 */
export class Comments implements field_.FieldOfHeadersOfMessage {
	public constructor(unstructured: string) {
		this.unstructured = unstructured;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Comments`,
			this.unstructured,
		);
		return header;
	}
	public readonly unstructured: string;
}
