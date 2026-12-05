import type {implementations_} from "../implementations/module.ts";
export type SupportedGroupList =
	| implementations_.withJustOneMailbox_.WithJustOneMailboxGroupList
	| implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxGroupList;
