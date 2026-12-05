import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {GroupList} from "../../GroupList.ts";
import {type_} from "./type/module.ts";
export class WithMoreThanOneMailboxGroupList implements GroupList<
	typeof type_.typeOfWithMoreThanOneMailboxGroupList
> {
	public constructor(
		...mailboxes:
			| readonly [
					mailbox_.Mailbox,
					...(readonly mailbox_.Mailbox[]),
					mailbox_.Mailbox,
			  ]
			| readonly [
					mailbox_.Mailbox,
					mailbox_.Mailbox,
					...(readonly mailbox_.Mailbox[]),
			  ]
	) {
		this.mailboxes = mailboxes;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec, void, void> {
		for (const mailbox of this.mailboxes) {
			const addrSpecs: Iterable<addrSpec_.AddrSpec> =
				mailbox.iterateAddrSpecs();
			for (const addrSpec of addrSpecs) {
				yield addrSpec;
				continue;
			}
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox, void, void> {
		for (const mailbox of this.mailboxes) {
			yield mailbox;
			continue;
		}
		return;
	}
	public readonly mailboxes:
		| readonly [
				mailbox_.Mailbox,
				...(readonly mailbox_.Mailbox[]),
				mailbox_.Mailbox,
		  ]
		| readonly [
				mailbox_.Mailbox,
				mailbox_.Mailbox,
				...(readonly mailbox_.Mailbox[]),
		  ];
	public serialize(): string {
		const stringifiedMailboxesOfThisGroupList: string = this.mailboxes
			.map<string>(function serializeMailbox(
				mailbox: mailbox_.Mailbox,
			): string {
				const stringifiedMailbox: string = mailbox.serialize();
				return stringifiedMailbox;
			})
			.join(`,`);
		const stringifiedGroupList: string = stringifiedMailboxesOfThisGroupList;
		return stringifiedGroupList;
	}
	public stringify(): string {
		const stringifiedMailboxesOfThisGroupList: string = this.mailboxes
			.map<string>(function stringifyMailbox(
				mailbox: mailbox_.Mailbox,
			): string {
				const stringifiedMailbox: string = mailbox.stringify();
				return stringifiedMailbox;
			})
			.join(`,`);
		const stringifiedGroupList: string = stringifiedMailboxesOfThisGroupList;
		return stringifiedGroupList;
	}
	public readonly type: typeof type_.typeOfWithMoreThanOneMailboxGroupList =
		type_.typeOfWithMoreThanOneMailboxGroupList;
}
