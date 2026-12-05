import type {implementations_} from "../implementations/module.ts";
export type SupportedMailboxList =
	| implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList
	| implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList;
