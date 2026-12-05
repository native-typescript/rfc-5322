import {msgId_} from "../../../../../../msg-id/module.ts";
export function createMsgIdsFromStringSafely(
	string: string,
): null | readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])] {
	const regex: RegExp = /<[^<>]+>/gu;
	const msgIds: msgId_.MsgId[] = [];
	for (;;) {
		const match: null | RegExpExecArray = regex.exec(string);
		if (match === null) {
			break;
		} else {
			const msgId: msgId_.MsgId | null =
				msgId_.creatingFromString_.safely_.createMsgIdFromStringSafely(
					match[0],
				);
			if (msgId === null) {
				return null;
			} else {
				msgIds.push(msgId);
				continue;
			}
		}
	}
	const [firstMsgId, ...restMsgIds] = msgIds;
	if (firstMsgId === undefined) {
		return null;
	} else {
		const tupleOfMsgIds: readonly [msgId_.MsgId, ...(readonly msgId_.MsgId[])] =
			[firstMsgId, ...restMsgIds];
		return tupleOfMsgIds;
	}
}
