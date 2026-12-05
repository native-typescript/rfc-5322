import type {msgId_} from "../../../../../../msg-id/module.ts";
import {safely_} from "../safely/module.ts";
export function createMsgIdsFromStringUnsafely(
	string: string,
): readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])] {
	const msgIds: null | readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])] =
		safely_.createMsgIdsFromStringSafely(string);
	if (msgIds === null) {
		const error: Error = new Error(`Invalid msg-id list string.`);
		throw error;
	} else {
		return msgIds;
	}
}
