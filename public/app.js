(function () {
  const $ = (id) => document.getElementById(id);

  const responseEl = $("response");

  function connectionPayload() {
    return {
      idInstance: $("idInstance").value.trim(),
      apiTokenInstance: $("apiTokenInstance").value.trim(),
    };
  }

  /** @param {string} phoneOrChatId */
  function toChatId(phoneOrChatId) {
    const raw = phoneOrChatId.trim();
    if (!raw) {
      return "";
    }
    if (raw.includes("@")) {
      return raw;
    }
    const digits = raw.replace(/\D/g, "");
    if (!digits) {
      return "";
    }
    return `${digits}@c.us`;
  }

  function fileNameFromUrl(urlString) {
    try {
      const u = new URL(urlString);
      const base = u.pathname.split("/").filter(Boolean).pop() || "file";
      return decodeURIComponent(base) || "file.bin";
    } catch {
      return "file.bin";
    }
  }

  function setResponse(obj) {
    responseEl.value =
      typeof obj === "string" ? obj : JSON.stringify(obj, null, 2);
  }

  async function postJson(path, body) {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let parsed;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = { raw: text };
    }
    return { httpStatus: res.status, parsed };
  }

  async function run(label, path, body) {
    const buttons = document.querySelectorAll(".api-btn");
    buttons.forEach((b) => {
      b.disabled = true;
    });
    try {
      const { httpStatus, parsed } = await postJson(path, body);
      setResponse({
        method: label,
        proxyHttpStatus: httpStatus,
        body: parsed,
      });
    } catch (err) {
      setResponse({
        method: label,
        error: err instanceof Error ? err.message : String(err),
      });
    } finally {
      buttons.forEach((b) => {
        b.disabled = false;
      });
    }
  }

  $("btnGetSettings").addEventListener("click", () => {
    run("getSettings", "/api/get-settings", connectionPayload());
  });

  $("btnGetState").addEventListener("click", () => {
    run(
      "getStateInstance",
      "/api/get-state-instance",
      connectionPayload()
    );
  });

  $("btnSendMessage").addEventListener("click", () => {
    run("sendMessage", "/api/send-message", {
      ...connectionPayload(),
      chatId: toChatId($("phoneMessage").value),
      message: $("message").value,
    });
  });

  $("btnSendFile").addEventListener("click", () => {
    const urlFile = $("urlFile").value.trim();
    const fileName = fileNameFromUrl(urlFile);
    run("sendFileByUrl", "/api/send-file-by-url", {
      ...connectionPayload(),
      chatId: toChatId($("phoneFile").value),
      urlFile,
      fileName,
    });
  });
})();
