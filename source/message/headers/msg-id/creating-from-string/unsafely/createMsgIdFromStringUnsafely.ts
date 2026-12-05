import type {MsgId} from "../../MsgId.ts";
import {safely_} from "../safely/module.ts";
export function createMsgIdFromStringUnsafely(string: string): MsgId {
	const msgId: MsgId | null = safely_.createMsgIdFromStringSafely(string);
	if (msgId === null) {
		const error: Error = new Error(`Invalid msg-id string.`);
		throw error;
	} else {
		return msgId;
	}
}
