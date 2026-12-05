import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {groupList_} from "../../../group-list/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {Group} from "../../Group.ts";
import rfc2047 from "rfc2047";
export class WithGroupListGroup implements Group {
	public constructor(
		displayName: string,
		groupList: groupList_.supported_.SupportedGroupList,
	) {
		this.displayName = displayName;
		this.groupList = groupList;
	}
	public readonly displayName: string;
	public readonly groupList: groupList_.supported_.SupportedGroupList;
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec, void, void> {
		const addrSpecs: Iterable<addrSpec_.AddrSpec, void, void> =
			this.groupList.iterateAddrSpecs();
		for (const addrSpec of addrSpecs) {
			yield addrSpec;
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox, void, void> {
		const mailboxes: Iterable<mailbox_.Mailbox, void, void> =
			this.groupList.iterateMailboxes();
		for (const mailbox of mailboxes) {
			yield mailbox;
			continue;
		}
		return;
	}
	public serialize(): `${string}:${string};` {
		const serializedDisplayNameOfThis: string = rfc2047.encode(
			this.displayName,
		);
		const serializedGroupListOfThis: string = this.groupList.serialize();
		const serializedGroup: `${string}:${string};` = `${serializedDisplayNameOfThis}:${serializedGroupListOfThis};`;
		return serializedGroup;
	}
	public stringify(): `${string}:${string};` {
		const stringifiedGroupListOfThis: string = this.groupList.stringify();
		const stringifiedThis: `${string}:${string};` = `${this.displayName}:${stringifiedGroupListOfThis};`;
		return stringifiedThis;
	}
}
