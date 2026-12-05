import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
import type {phrase_} from "../../../../phrase/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.5
 */
export class Keywords implements field_.FieldOfHeadersOfMessage {
	public constructor(
		...phrases: readonly [phrase_.Phrase, ...(readonly phrase_.Phrase[])]
	) {
		this.phrases = phrases;
	}
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Keywords`,
			this.phrases
				.map<string>(function serializePhrase(phrase: phrase_.Phrase): string {
					const serializedPhrase: string = phrase.serialize();
					return serializedPhrase;
				})
				.join(`,`),
		);
		return header;
	}
	public readonly phrases: readonly [
		phrase_.Phrase,
		...(readonly phrase_.Phrase[]),
	];
}
