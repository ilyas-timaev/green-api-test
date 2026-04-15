const config = require("../config");

/**
 * @param {string} idInstance
 * @param {string} apiTokenInstance
 * @param {string} methodPath e.g. getSettings (no slashes)
 */
function instanceUrl(idInstance, apiTokenInstance, methodPath) {
  const base = config.greenApiBaseUrl;
  return `${base}/waInstance${idInstance}/${methodPath}/${apiTokenInstance}`;
}

/**
 * @param {string} url
 * @param {RequestInit} [init]
 */
async function fetchGreenApi(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: res.status, data };
}

async function getSettings(idInstance, apiTokenInstance) {
  const url = instanceUrl(idInstance, apiTokenInstance, "getSettings");
  return fetchGreenApi(url, { method: "GET" });
}

async function getStateInstance(idInstance, apiTokenInstance) {
  const url = instanceUrl(idInstance, apiTokenInstance, "getStateInstance");
  return fetchGreenApi(url, { method: "GET" });
}

async function sendMessage(idInstance, apiTokenInstance, payload) {
  const url = instanceUrl(idInstance, apiTokenInstance, "sendMessage");
  return fetchGreenApi(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

async function sendFileByUrl(idInstance, apiTokenInstance, payload) {
  const url = instanceUrl(idInstance, apiTokenInstance, "sendFileByUrl");
  return fetchGreenApi(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

module.exports = {
  getSettings,
  getStateInstance,
  sendMessage,
  sendFileByUrl,
};
