import type {serializable_} from "../../serializable/module.ts";
import type {idLeft_} from "./id-left/module.ts";
import type {idRight_} from "./id-right/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.4
 */
export class MsgId implements serializable_.Serializable {
	public constructor(idLeft: idLeft_.IdLeft, idRight: idRight_.IdRight) {
		this.idLeft = idLeft;
		this.idRight = idRight;
	}
	public equals(otherMsgId: MsgId): boolean {
		return (
			this.idLeft === otherMsgId.idLeft && this.idRight === otherMsgId.idRight
		);
	}
	public idLeft: idLeft_.IdLeft;
	public idRight: idRight_.IdRight;
	public serialize(): `<${idLeft_.IdLeft}@${idRight_.IdRight}>` {
		const serializedThis: `<${idLeft_.IdLeft}@${idRight_.IdRight}>` = `<${this.idLeft}@${this.idRight}>`;
		return serializedThis;
	}
}
