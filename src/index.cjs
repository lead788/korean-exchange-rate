'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getExchangeRate: { path: "/rest/exchange_rate", method: "POST" },
};

/** 환율 조회 */
function getExchangeRate(input, options) {
	return request(OPS.getExchangeRate, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getExchangeRate: bind(getExchangeRate),
	};
}

module.exports = getExchangeRate;
module.exports.default = getExchangeRate;
Object.assign(module.exports, { getExchangeRate, createClient, ApickError });
