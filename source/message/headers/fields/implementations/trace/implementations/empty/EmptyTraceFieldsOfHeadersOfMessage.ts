import type {header_} from "../../../../../header/module.ts";
import type {TraceFieldsOfHeadersOfMessage} from "../../TraceFieldsOfHeadersOfMessage.ts";
import {type_} from "./type/module.ts";
export class EmptyTraceFieldsOfHeadersOfMessage implements TraceFieldsOfHeadersOfMessage<
	null,
	null,
	typeof type_.typeOfEmptyTraceFieldsOfHeadersOfMessage
> {
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		return;
	}
	public readonly receiveds: null = null;
	public readonly return_: null = null;
	public readonly type: typeof type_.typeOfEmptyTraceFieldsOfHeadersOfMessage =
		type_.typeOfEmptyTraceFieldsOfHeadersOfMessage;
}
