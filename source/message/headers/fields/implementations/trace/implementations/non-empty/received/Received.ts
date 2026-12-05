import type {dateTime_} from "../../../../../../date-time/module.ts";
import type {field_} from "../../../../../../field/module.ts";
import {header_} from "../../../../../../header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.7
 */
export class Received implements field_.FieldOfHeadersOfMessage {
	public constructor(receivedTokens: string, dateTime: dateTime_.DateTime) {
		this.dateTime = dateTime;
		this.receivedTokens = receivedTokens;
	}
	public readonly dateTime: dateTime_.DateTime;
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Received`,
			`${this.receivedTokens};${this.dateTime.toUTCString()}`,
		);
		return header;
	}
	public readonly receivedTokens: string;
}
