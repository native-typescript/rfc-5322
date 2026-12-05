import type {header_} from "../../../../header/module.ts";
import {phrase_} from "../../../../phrase/module.ts";
import {comments_} from "../comments/module.ts";
import {InformationalFieldsOfHeadersOfMessage} from "../InformationalFieldsOfHeadersOfMessage.ts";
import {keywords_} from "../keywords/module.ts";
import {subject_} from "../subject/module.ts";
import rfc2047 from "rfc2047";
export function computeInformationalFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): InformationalFieldsOfHeadersOfMessage {
	let comments:
		[comments_.Comments, ...(readonly comments_.Comments[])] | null = null;
	let keywords:
		[keywords_.Keywords, ...(readonly keywords_.Keywords[])] | null = null;
	let subject: null | subject_.Subject = null;
	for (const header of headers) {
		switch (header.name) {
			case `Comments`: {
				const decodedComment: string = rfc2047.decode(header.value);
				const comment: comments_.Comments = new comments_.Comments(
					decodedComment,
				);
				if (comments === null) {
					comments = [comment];
					continue;
				} else {
					comments = [...comments, comment];
					continue;
				}
			}
			case `Keywords`: {
				const keywordValues: readonly string[] = header.value
					.split(`,`)
					.map<string>(function trimKeywordValue(keywordValue: string): string {
						const trimmedKeywordValue: string = keywordValue.trim();
						return trimmedKeywordValue;
					});
				const [firstKeywordValue, ...restKeywordValues] = keywordValues;
				if (firstKeywordValue === undefined || firstKeywordValue === ``) {
					const error: Error = new Error(`Invalid Keywords header format`);
					throw error;
				} else {
					const phrasesOfKeyword: [
						phrase_.Phrase,
						...(readonly phrase_.Phrase[]),
					] = [new phrase_.Phrase(rfc2047.decode(firstKeywordValue))];
					for (const restKeywordValue of restKeywordValues) {
						if (restKeywordValue === ``) {
							const error: Error = new Error(`Invalid Keywords header format`);
							throw error;
						}
						phrasesOfKeyword.push(
							new phrase_.Phrase(rfc2047.decode(restKeywordValue)),
						);
						continue;
					}
					const keyword: keywords_.Keywords = new keywords_.Keywords(
						...phrasesOfKeyword,
					);
					if (keywords === null) {
						keywords = [keyword];
						continue;
					} else {
						keywords = [...keywords, keyword];
						continue;
					}
				}
			}
			case `Subject`: {
				if (subject === null) {
					subject = new subject_.Subject(rfc2047.decode(header.value));
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Subject headers are not allowed`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	const informationalFields: InformationalFieldsOfHeadersOfMessage =
		new InformationalFieldsOfHeadersOfMessage(comments, keywords, subject);
	return informationalFields;
}
