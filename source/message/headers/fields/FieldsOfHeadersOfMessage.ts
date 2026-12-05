import type {header_} from "../header/module.ts";
export interface FieldsOfHeadersOfMessage {
	headerify(): IteratorObject<header_.HeaderOfMessage, void, void>;
}
