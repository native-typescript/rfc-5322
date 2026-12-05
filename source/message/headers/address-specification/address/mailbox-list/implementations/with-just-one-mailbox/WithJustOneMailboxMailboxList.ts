import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {MailboxList} from "../../MailboxList.ts";
import {type_} from "./type/module.ts";
export class WithJustOneMailboxMailboxList implements MailboxList<
	typeof type_.typeOfWithJustOneMailboxMailboxList
> {
	public constructor(mailbox: mailbox_.Mailbox) {
		this.mailbox = mailbox;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec> {
		const addrSpecs: Iterable<addrSpec_.AddrSpec> =
			this.mailbox.iterateAddrSpecs();
		for (const addrSpec of addrSpecs) {
			yield addrSpec;
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox> {
		yield this.mailbox;
		return;
	}
	public readonly mailbox: mailbox_.Mailbox;
	public serialize(): string {
		const stringifiedMailboxList: string = this.mailbox.serialize();
		return stringifiedMailboxList;
	}
	public stringify(): string {
		const stringifiedMailboxList: string = this.mailbox.serialize();
		return stringifiedMailboxList;
	}
	public readonly type: typeof type_.typeOfWithJustOneMailboxMailboxList =
		type_.typeOfWithJustOneMailboxMailboxList;
}
