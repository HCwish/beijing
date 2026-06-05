const cooldownSeconds = 5 * 60;

export async function onRequestPost({ request, env }) {
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("x-forwarded-for") ||
    "unknown";
  const rateLimitKey = new Request(`https://vpro.local/contact-rate/${encodeURIComponent(ip)}`);
  const existing = await caches.default.match(rateLimitKey);

  if (existing) {
    return json({ message: "提交太频繁，请 5 分钟后再试。" }, 429);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ message: "提交内容格式不正确。" }, 400);
  }

  const displayName = String(payload.displayName || payload.name || "").trim();
  const contactValue = String(payload.contactValue || "").trim();

  if (!displayName || displayName.length > 40) {
    return json({ message: "请填写 1-40 个字的称呼。" }, 400);
  }

  if (!isValidContact(contactValue)) {
    return json({ message: "请填写正确的联系方式。" }, 400);
  }

  const submittedAt = new Date().toISOString();
  const contact = {
    id: crypto.randomUUID(),
    displayName,
    contactValue,
    submittedAt,
    page: String(payload.page || "unknown").slice(0, 40),
    ip
  };
  const text = [
    "VPRO 新咨询",
    `称呼：${displayName}`,
    `联系方式：${contactValue}`,
    `提交时间：${submittedAt}`,
    `IP：${ip}`
  ].join("\n");

  console.log(
    JSON.stringify({
      event: "vpro_contact",
      displayName,
      contactValue,
      submittedAt,
      ip
    })
  );

  const notifyUrl = env.CONTACT_NOTIFY_WEBHOOK || env.QQ_NOTIFY_WEBHOOK || "";
  if (notifyUrl) {
    const notifyBody = buildWebhookBody(notifyUrl, text, {
      displayName,
      contactValue,
      submittedAt,
      ip
    });
    const notifyResponse = await fetch(notifyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(notifyBody)
    });

    if (!notifyResponse.ok) {
      return json({ message: "通知发送失败，请直接点击页面上的 QQ 或邮箱联系我们。" }, 502);
    }
  }

  const contactsStore = getContactsStore(env);
  if (contactsStore) {
    const key = `contact:${String(Date.now()).padStart(13, "0")}:${contact.id}`;
    await contactsStore.put(key, JSON.stringify(contact), {
      metadata: {
        displayName,
        submittedAt
      }
    });
  }

  await caches.default.put(
    rateLimitKey,
    new Response("1", {
      headers: {
        "Cache-Control": `public, max-age=${cooldownSeconds}`
      }
    })
  );

  const message = contactsStore
    ? "已收到你的联系方式，我们会主动联系你。"
    : "已提交，但后台存储空间还未配置，请同时点击页面上的 QQ 或邮箱联系我们。";

  return json({ message }, 200);
}

export function onRequestGet() {
  return json({ message: "Method Not Allowed" }, 405);
}

function isValidContact(value) {
  return value.length >= 3 && value.length <= 120;
}

function getContactsStore(env) {
  return env.CONTACTS || env.CONTACTS_KV || null;
}

function buildWebhookBody(url, text, detail) {
  if (url.includes("open.feishu.cn")) {
    return {
      msg_type: "text",
      content: {
        text
      }
    };
  }

  if (url.includes("qyapi.weixin.qq.com") || url.includes("oapi.dingtalk.com")) {
    return {
      msgtype: "text",
      text: {
        content: text
      }
    };
  }

  return {
    text,
    ...detail
  };
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
