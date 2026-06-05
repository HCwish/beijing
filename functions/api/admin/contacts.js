export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) {
    return json({ message: "后台密码未配置，请先设置 ADMIN_PASSWORD 环境变量。" }, 500);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ message: "请求格式不正确。" }, 400);
  }

  const password = String(payload.password || "");
  if (password !== env.ADMIN_PASSWORD) {
    return json({ message: "后台密码错误。" }, 401);
  }

  const contactsStore = getContactsStore(env);
  if (!contactsStore) {
    return json({ message: "联系人存储空间未配置，请绑定 KV：CONTACTS。" }, 500);
  }

  const keys = await listContactKeys(contactsStore);
  const contacts = await Promise.all(
    keys.map(async (key) => {
      const item = await contactsStore.get(key.name, "json");
      return item ? { key: key.name, ...item } : null;
    })
  );

  return json({
    contacts: contacts
      .filter(Boolean)
      .sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)))
  });
}

export function onRequestGet() {
  return json({ message: "Method Not Allowed" }, 405);
}

async function listContactKeys(contactsStore) {
  const allKeys = [];
  let cursor;

  do {
    const result = await contactsStore.list({
      prefix: "contact:",
      cursor,
      limit: 100
    });
    allKeys.push(...result.keys);
    cursor = result.list_complete ? undefined : result.cursor;
  } while (cursor && allKeys.length < 500);

  return allKeys;
}

function getContactsStore(env) {
  return env.CONTACTS || env.CONTACTS_KV || null;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
}
