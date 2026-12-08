// Built-in Anti-Ban Protection Engine (Jitter, Cool-Down, Spintax, Daily Warm-up Cap)
export class WhatsAppAntiBanEngine {
  constructor(config = {}) {
    this.minDelaySec = config.minDelaySec ?? 8;
    this.maxDelaySec = config.maxDelaySec ?? 25;
    this.batchSize = config.batchSize ?? 40;
    this.coolDownMinutes = config.coolDownMinutes ?? 7;
    this.dailyWarmupCap = config.dailyWarmupCap ?? 1000;
    this.sentToday = 0;
  }

  getRandomHumanDelayMs() {
    const sec = Math.floor(Math.random() * (this.maxDelaySec - this.minDelaySec + 1)) + this.minDelaySec;
    return sec * 1000;
  }

  applySpintax(template, vars = {}) {
    let resolved = template.replace(/\{([^{}|]+\|[^{}]+)\}/g, (_, group) => {
      const options = group.split('|');
      return options[Math.floor(Math.random() * options.length)];
    });
    Object.entries(vars).forEach(([k, v]) => {
      resolved = resolved.replaceAll(`{${k}}`, v);
    });
    return resolved;
  }

  canSendMore() {
    return this.sentToday < this.dailyWarmupCap;
  }
}
