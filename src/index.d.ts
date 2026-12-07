export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetExchangeRateInput {
	/** 조회할 월입니다. `YYYYMM`(예: `202609`) 또는 `YYYY-MM`로 보냅니다. 생략하면 지난달이고, 이번 달과 이후 달은 받지 않습니다. `date`와 함께 보낼 수 없습니다. */
	month?: string;
	/** 일별 매매기준율을 조회할 날짜입니다. `YYYYMMDD`(예: `20261114`) 또는 `YYYY-MM-DD`로 보냅니다. 생략하면 오늘이고, 미래 날짜는 받지 않습니다. `month`와 함께 보낼 수 없습니다. */
	date?: string;
	/** 받을 통화 코드를 쉼표로 구분해 보냅니다(영문 3자리, 최대 60개). 예: `USD,JPY,EUR`. 생략하면 제공되는 통화 전체(현재 22종)를 돌려줍니다. 요청 통화가 제공되지 않으면 `missing_currencies`에 표시됩니다. */
	currency?: string;
}
/** 환율 조회 */
export function getExchangeRate(input: GetExchangeRateInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getExchangeRate(input: GetExchangeRateInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getExchangeRate;
export default main;
