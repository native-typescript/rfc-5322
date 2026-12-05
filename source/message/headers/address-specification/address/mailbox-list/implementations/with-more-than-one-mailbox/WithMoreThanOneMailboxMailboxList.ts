import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {MailboxList} from "../../MailboxList.ts";
import {type_} from "./type/module.ts";
export class WithMoreThanOneMailboxMailboxList implements MailboxList<
	typeof type_.typeOfWithMoreThanOneMailboxMailboxList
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
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec> {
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
	public *iterateMailboxes(): Generator<mailbox_.Mailbox> {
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
		const serializedThis: string = this.mailboxes
			.map<string>(function serializeMailbox(
				mailbox: mailbox_.Mailbox,
			): string {
				const serializedMailbox: string = mailbox.serialize();
				return serializedMailbox;
			})
			.join(`,`);
		return serializedThis;
	}
	public stringify(): string {
		const stringifiedThis: string = this.mailboxes
			.map<string>(function stringifyMailbox(
				mailbox: mailbox_.Mailbox,
			): string {
				const stringifiedMailbox: string = mailbox.stringify();
				return stringifiedMailbox;
			})
			.join(`,`);
		return stringifiedThis;
	}
	public readonly type: typeof type_.typeOfWithMoreThanOneMailboxMailboxList =
		type_.typeOfWithMoreThanOneMailboxMailboxList;
}
