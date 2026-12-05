import {groupList_} from "../../../group-list/module.ts";
import type {Group} from "../../Group.ts";
import {implementations_} from "../../implementations/module.ts";
import rfc2047 from "rfc2047";
export function createGroupFromStringSafely(string: string): Group | null {
	/* eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion */
	const match = /^(?<displayName>[^:;]+):(?<groupList>[^:;]+)?;$/u.exec(
		string,
	) as
		| null
		| (RegExpExecArray & {
				groups: {displayName: string; groupList: string | undefined};
		  });
	if (match === null) {
		return null;
	} else {
		const displayNameOfGroup: string = rfc2047.decode(
			match.groups.displayName.trim(),
		);
		if (match.groups.groupList === undefined) {
			const group: implementations_.withoutGroupList_.WithoutGroupListGroup =
				new implementations_.withoutGroupList_.WithoutGroupListGroup(
					displayNameOfGroup,
				);
			return group;
		} else {
			const groupListOfGroup: groupList_.supported_.SupportedGroupList | null =
				groupList_.creatingFromString_.safely_.createGroupListFromStringSafely(
					match.groups.groupList,
				);
			if (groupListOfGroup === null) {
				return null;
			} else {
				const group: implementations_.withGroupList_.WithGroupListGroup =
					new implementations_.withGroupList_.WithGroupListGroup(
						displayNameOfGroup,
						groupListOfGroup,
					);
				return group;
			}
		}
	}
}
