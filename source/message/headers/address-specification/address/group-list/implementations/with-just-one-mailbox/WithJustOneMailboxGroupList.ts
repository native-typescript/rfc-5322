import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {GroupList} from "../../GroupList.ts";
import {type_} from "./type/module.ts";
export class WithJustOneMailboxGroupList implements GroupList<
	typeof type_.typeOfWithJustOneMailboxGroupList
> {
	public constructor(mailbox: mailbox_.Mailbox) {
		this.mailbox = mailbox;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec, void, void> {
		const addrSpecs: Iterable<addrSpec_.AddrSpec> =
			this.mailbox.iterateAddrSpecs();
		for (const addrSpec of addrSpecs) {
			yield addrSpec;
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox, void, void> {
		yield this.mailbox;
		return;
	}
	public readonly mailbox: mailbox_.Mailbox;
	public serialize(): string {
		const stringifiedGroupList: string = this.mailbox.serialize();
		return stringifiedGroupList;
	}
	public stringify(): string {
		const stringifiedGroupList: string = this.mailbox.serialize();
		return stringifiedGroupList;
	}
	public readonly type: typeof type_.typeOfWithJustOneMailboxGroupList =
		type_.typeOfWithJustOneMailboxGroupList;
}
