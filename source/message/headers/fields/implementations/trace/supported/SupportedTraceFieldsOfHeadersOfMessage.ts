import type {implementations_} from "../implementations/module.ts";
export type SupportedTraceFieldsOfHeadersOfMessage =
	| implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage
	| implementations_.nonEmpty_.NonEmptyTraceFieldsOfHeadersOfMessage;
