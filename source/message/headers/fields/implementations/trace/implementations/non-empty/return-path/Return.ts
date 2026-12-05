import type {field_} from "../../../../../../field/module.ts";
import {header_} from "../../../../../../header/module.ts";
import type {path_} from "./path/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.7
 */
export class Return implements field_.FieldOfHeadersOfMessage {
	public constructor(path: path_.Path) {
		this.path = path;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Return-Path`,
			this.path.serialize(),
		);
		return header;
	}
	public readonly path: path_.Path;
}
