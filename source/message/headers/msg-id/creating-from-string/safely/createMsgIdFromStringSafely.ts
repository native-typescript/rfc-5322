import type {idLeft_} from "../../id-left/module.ts";
import type {idRight_} from "../../id-right/module.ts";
import {MsgId} from "../../MsgId.ts";
export function createMsgIdFromStringSafely(string: string): MsgId | null {
	const match:
		| null
		| (RegExpExecArray & {
				readonly groups: {
					readonly idLeft: idLeft_.IdLeft;
					readonly idRight: idRight_.IdRight;
				};
				/* eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion */
		  }) = /^<(?<idLeft>.+)@(?<idRight>.+)>$/u.exec(string) as
		| null
		| (RegExpExecArray & {
				readonly groups: {
					readonly idLeft: idLeft_.IdLeft;
					readonly idRight: idRight_.IdRight;
				};
		  });
	if (match === null) {
		return null;
	} else {
		const msgId: MsgId = new MsgId(match.groups.idLeft, match.groups.idRight);
		return msgId;
	}
}
