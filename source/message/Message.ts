import type {headers_} from "./headers/module.ts";
import type {serializable_} from "./serializable/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322
 */
export interface Message extends serializable_.Serializable {
	/**
	 * https://datatracker.ietf.org/doc/html/rfc5322#section-2.2
	 */
	readonly headers: headers_.HeadersOfMessage;
}
