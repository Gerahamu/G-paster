export type ScreenAccess = "not-determined" | "granted" | "denied" | "restricted" | "unknown";

export class ScreenAccessError extends Error {
  constructor(readonly status: ScreenAccess, cause?: unknown) {
    super("Screen recording access unavailable", { cause });
  }
}

export function readAccess(query: () => ScreenAccess): ScreenAccess {
  try { return query(); } catch { return "unknown"; }
}

// Only the user's capture action can trigger a first-use system prompt.
// A successful capture is authoritative. Never retry a denied request in a loop.
export async function withScreenAccess<T>(query: () => ScreenAccess, acquire: () => Promise<T>): Promise<T> {
  const before = readAccess(query);
  if (before === "restricted" || before === "denied") throw new ScreenAccessError(before);
  try {
    return await acquire();
  } catch (error) {
    const after = readAccess(query);
    if (after === "granted" || after === "unknown") throw error;
    throw new ScreenAccessError(after, error);
  }
}

export class PermissionNotices {
  private last?: { status: ScreenAccess; time: number };

  reset(): void { this.last = undefined; }

  shouldShow(status: ScreenAccess, time = Date.now()): boolean {
    if (this.last?.status === status && time >= this.last.time && time - this.last.time < 30_000) return false;
    this.last = { status, time };
    return true;
  }
}

export function accessGuide(status: ScreenAccess, language: "zh" | "en") {
  const zh = language === "zh";
  const messages = {
    granted: ["macOS 已允许录制屏幕", "Screen recording is allowed"],
    denied: ["macOS 拒绝了当前应用的录屏请求", "macOS denied screen access to this copy of G-paster"],
    restricted: ["系统策略限制了录屏", "Screen recording is restricted by system policy"],
    "not-determined": ["录屏授权尚未完成", "Screen recording permission is pending"],
    unknown: ["暂时无法确认录屏权限", "Screen recording status is unavailable"]
  };
  const details = {
    granted: ["如果截图仍失败，请检查显示器连接，退出并重新打开应用后重试。", "If capture fails, check your displays and reopen the app."],
    denied: [
      "在「隐私与安全性 → 屏幕与系统音频录制」中允许 G-paster，然后退出并重新打开。若已开启仍失败，更新后可能保留了旧签名的授权。请在列表中仅移除 G-paster，再用「+」添加下方应用并重新授权。",
      "Allow G-paster in Privacy & Security → Screen & System Audio Recording, then quit and reopen it. If already enabled, an update may have changed the signing identity. Remove only G-paster from that list, add the copy below with + and grant access again."
    ],
    restricted: ["请联系设备管理员确认录屏策略。重复打开设置或重装应用无法解除此限制。", "Ask your device administrator about screen recording restrictions."],
    "not-determined": ["使用「区域截图」并按 macOS 提示允许录屏。若未看到请求，请在「屏幕与系统音频录制」中添加下方应用。", "Choose Capture region and allow access when prompted. If no prompt appears, add the app below under Screen & System Audio Recording."],
    unknown: ["请检查「屏幕与系统音频录制」中的当前应用，或重新打开应用后再试。", "Check this copy under Screen & System Audio Recording or reopen it and try again."]
  };
  return { message: messages[status][zh ? 0 : 1], detail: details[status][zh ? 0 : 1] };
}

export function signingSummary(details: string, language: "zh" | "en"): string {
  const hash = /^CDHash=([a-f0-9]{40,64})$/im.exec(details)?.[1].slice(0, 12);
  const team = /^TeamIdentifier=([A-Z0-9]{10})$/m.exec(details)?.[1];
  const type = /^Signature=adhoc$/m.test(details)
    ? (language === "zh" ? "临时签名" : "Ad-hoc signature")
    : team ? "Team " + team : "";
  return [type, hash ? "CDHash " + hash : ""].filter(Boolean).join(" · ");
}
