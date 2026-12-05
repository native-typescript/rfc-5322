import type {header_} from "../../../header/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {comments_} from "./comments/module.ts";
import type {keywords_} from "./keywords/module.ts";
import type {subject_} from "./subject/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.5
 */
export class InformationalFieldsOfHeadersOfMessage implements FieldsOfHeadersOfMessage {
	public constructor(
		commentses:
			null | readonly [comments_.Comments, ...(readonly comments_.Comments[])],
		keywordses:
			null | readonly [keywords_.Keywords, ...(readonly keywords_.Keywords[])],
		subject: null | subject_.Subject,
	) {
		this.commentses = commentses;
		this.keywordses = keywordses;
		this.subject = subject;
	}
	public readonly commentses:
		null | readonly [comments_.Comments, ...(readonly comments_.Comments[])];
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		if (this.commentses !== null) {
			for (const comment of this.commentses) {
				const header: header_.HeaderOfMessage = comment.headerify();
				yield header;
				continue;
			}
		}
		if (this.keywordses !== null) {
			for (const keyword of this.keywordses) {
				const header: header_.HeaderOfMessage = keyword.headerify();
				yield header;
				continue;
			}
		}
		if (this.subject !== null) {
			const header: header_.HeaderOfMessage = this.subject.headerify();
			yield header;
		}
		return;
	}
	public readonly keywordses:
		null | readonly [keywords_.Keywords, ...(readonly keywords_.Keywords[])];
	public readonly subject: null | subject_.Subject;
}
