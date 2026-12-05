import type {header_} from "../../../../../header/module.ts";
import type {TraceFieldsOfHeadersOfMessage} from "../../TraceFieldsOfHeadersOfMessage.ts";
import type {received_} from "./received/module.ts";
import type {returnPath_} from "./return-path/module.ts";
import {type_} from "./type/module.ts";
export class NonEmptyTraceFieldsOfHeadersOfMessage implements TraceFieldsOfHeadersOfMessage<
	readonly [received_.Received, ...(readonly received_.Received[])],
	null | returnPath_.Return,
	typeof type_.typeOfNonEmptyTraceFieldsOfHeadersOfMessage
> {
	public constructor(
		return_: null | returnPath_.Return,
		receiveds: readonly [
			received_.Received,
			...(readonly received_.Received[]),
		],
	) {
		this.receiveds = receiveds;
		this.return_ = return_;
	}
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		if (this.return_ !== null) {
			const header: header_.HeaderOfMessage = this.return_.headerify();
			yield header;
		}
		for (const received of this.receiveds) {
			const header: header_.HeaderOfMessage = received.headerify();
			yield header;
			continue;
		}
		return;
	}
	public readonly receiveds: readonly [
		received_.Received,
		...(readonly received_.Received[]),
	];
	public readonly return_: null | returnPath_.Return;
	public readonly type: typeof type_.typeOfNonEmptyTraceFieldsOfHeadersOfMessage =
		type_.typeOfNonEmptyTraceFieldsOfHeadersOfMessage;
}
