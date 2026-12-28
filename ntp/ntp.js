const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  const source = document.getElementById(button.dataset.copy);
  if (!source) return;
  const original = button.textContent;
  let timer;

  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(source);
      button.textContent = "Selected";
    }
    timer = setTimeout(() => {
      button.textContent = original;
    }, 1800);
  });
});

(function loadNtpPoolQuality() {
  const statusEl = document.getElementById("pool-status");
  const messageEl = document.getElementById("pool-message");
  const contentEl = document.getElementById("pool-content");
  if (!statusEl || !messageEl || !contentEl) return;

  const SERVER_IP = "47.251.28.94";
  const REPORT_URL = `https://www.ntppool.org/scores/${SERVER_IP}`;
  const COMBINED_URL = `${REPORT_URL}/json?limit=200`;
  const MONITORS_URL = `${REPORT_URL}/json?limit=150&monitor=*`;
  const SVG_NS = "http://www.w3.org/2000/svg";

  function median(values) {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function formatRelative(msTimestamp) {
    const diffSec = Math.max(0, Math.round((Date.now() - msTimestamp) / 1000));
    if (diffSec < 60) return `${diffSec}s ago`;
    const mins = Math.round(diffSec / 60);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.round(mins / 60);
    if (hours < 48) return `${hours}h ago`;
    return `${Math.round(hours / 24)}d ago`;
  }

  function formatUtcShort(secTimestamp) {
    const d = new Date(secTimestamp * 1000);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const hh = String(d.getUTCHours()).padStart(2, "0");
    const mm = String(d.getUTCMinutes()).padStart(2, "0");
    return `${months[d.getUTCMonth()]} ${d.getUTCDate()} ${hh}:${mm}`;
  }

  function formatSignedMs(ms) {
    if (typeof ms !== "number" || !Number.isFinite(ms)) return "—";
    const sign = ms > 0 ? "+" : "";
    return `${sign}${ms.toFixed(2)} ms`;
  }

  function svgEl(tag, attrs = {}, text) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function renderChart(container, points) {
    container.textContent = "";
    if (points.length < 2) {
      const p = document.createElement("p");
      p.className = "chart-meta";
      p.textContent = "Not enough history points yet to draw a chart.";
      container.appendChild(p);
      return;
    }

    const width = 720;
    const height = 156;
    const pad = { top: 14, right: 14, bottom: 24, left: 36 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const minTs = points[0].ts;
    const maxTs = points[points.length - 1].ts;
    const spanTs = Math.max(1, maxTs - minTs);

    const rawMin = Math.min(...points.map((p) => p.score));
    const yMax = 20;
    const yMin = rawMin >= 0 ? 0 : Math.max(-100, Math.floor(rawMin / 10) * 10);
    const spanY = Math.max(1, yMax - yMin);

    const xOf = (ts) => pad.left + ((ts - minTs) / spanTs) * plotW;
    const yOf = (score) => pad.top + ((yMax - score) / spanY) * plotH;

    const svg = svgEl("svg", {
      viewBox: `0 0 ${width} ${height}`,
      preserveAspectRatio: "xMidYMid meet",
    });

    const ticks = yMin < 0 ? [20, 10, 0, yMin] : [20, 10, 0];
    for (const tick of ticks) {
      const y = yOf(tick);
      const isThreshold = tick === 10;
      svg.appendChild(
        svgEl("line", {
          x1: pad.left,
          x2: width - pad.right,
          y1: y.toFixed(1),
          y2: y.toFixed(1),
          stroke: isThreshold ? "#9db8a7" : "#ebebeb",
          "stroke-width": 1,
          ...(isThreshold ? { "stroke-dasharray": "4 4" } : {}),
        }),
      );
      svg.appendChild(
        svgEl(
          "text",
          {
            x: pad.left - 8,
            y: (y + 3.5).toFixed(1),
            "text-anchor": "end",
            fill: isThreshold ? "#2f5b43" : "#767676",
            "font-size": "11",
            "font-family": "ui-monospace, SFMono-Regular, Consolas, monospace",
          },
          String(tick),
        ),
      );
    }

    const coords = points.map((p) => [xOf(p.ts), yOf(Math.max(yMin, Math.min(yMax, p.score)))]);
    const linePath = coords
      .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
    const baseY = yOf(yMin).toFixed(1);
    const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${baseY} L${coords[0][0].toFixed(1)},${baseY} Z`;

    svg.appendChild(svgEl("path", { d: areaPath, fill: "#e5efe9", "fill-opacity": "0.7" }));
    svg.appendChild(
      svgEl("path", {
        d: linePath,
        fill: "none",
        stroke: "#2f5b43",
        "stroke-width": "2",
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      }),
    );

    const [lastX, lastY] = coords[coords.length - 1];
    svg.appendChild(svgEl("circle", { cx: lastX.toFixed(1), cy: lastY.toFixed(1), r: "3.5", fill: "#2f5b43" }));

    const labelPoints = [
      { ts: minTs, anchor: "start", x: pad.left },
      { ts: Math.round((minTs + maxTs) / 2), anchor: "middle", x: pad.left + plotW / 2 },
      { ts: maxTs, anchor: "end", x: width - pad.right },
    ];
    for (const lp of labelPoints) {
      svg.appendChild(
        svgEl(
          "text",
          {
            x: lp.x.toFixed(1),
            y: height - 5,
            "text-anchor": lp.anchor,
            fill: "#767676",
            "font-size": "11",
            "font-family": "ui-monospace, SFMono-Regular, Consolas, monospace",
          },
          `${formatUtcShort(lp.ts)} UTC`,
        ),
      );
    }

    container.appendChild(svg);
  }

  function showUnavailable() {
    statusEl.dataset.state = "error";
    messageEl.textContent = "Live measurements are currently unavailable — ";
    const link = document.createElement("a");
    link.href = REPORT_URL;
    link.rel = "noreferrer";
    link.textContent = "view current scores on ntppool.org";
    messageEl.appendChild(link);
    messageEl.appendChild(document.createTextNode("."));
  }

  async function fetchJson(url, signal) {
    const resp = await fetch(url, { signal, headers: { Accept: "application/json" } });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.json();
  }

  async function init() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const [combined, all] = await Promise.all([
        fetchJson(COMBINED_URL, controller.signal),
        fetchJson(MONITORS_URL, controller.signal),
      ]);
      clearTimeout(timeout);

      const scoreMonitor = (combined.monitors || []).find((m) => m.type === "score");
      const combinedHistory = (combined.history || [])
        .filter((r) => typeof r.ts === "number" && typeof r.score === "number")
        .sort((a, b) => a.ts - b.ts);

      const currentScore =
        scoreMonitor && typeof scoreMonitor.score === "number"
          ? scoreMonitor.score
          : combinedHistory.length
            ? combinedHistory[combinedHistory.length - 1].score
            : null;

      if (currentScore === null) {
        showUnavailable();
        return;
      }

      const activeMonitors = (all.monitors || [])
        .filter((m) => m.type === "monitor" && m.status === "active")
        .sort((a, b) => (a.avg_rtt ?? Infinity) - (b.avg_rtt ?? Infinity));
      const activeIds = new Set(activeMonitors.map((m) => m.id));

      const allHistory = Array.isArray(all.history) ? all.history : [];
      const activeChecks = allHistory.filter((r) => activeIds.has(r.monitor_id));
      const lastOffsetByMonitor = new Map();
      for (const row of allHistory) {
        if (!lastOffsetByMonitor.has(row.monitor_id) && typeof row.offset === "number") {
          lastOffsetByMonitor.set(row.monitor_id, row.offset * 1000);
        }
      }

      const absOffsets = activeChecks
        .filter((r) => typeof r.offset === "number")
        .map((r) => Math.abs(r.offset * 1000));
      const medOffset = median(absOffsets);

      const stepChecks = activeChecks.filter((r) => typeof r.step === "number");
      const okChecks = stepChecks.filter((r) => r.step > 0).length;
      const reachPct = stepChecks.length ? (100 * okChecks) / stepChecks.length : null;

      const rtts = activeMonitors.map((m) => m.avg_rtt).filter((v) => typeof v === "number");
      const medRtt = median(rtts);

      // Inline badge in summary card
      const inlineBadge = document.getElementById("pool-inline-badge");
      if (inlineBadge) {
        inlineBadge.textContent = `${currentScore.toFixed(1)} / 20`;
        inlineBadge.hidden = false;
      }

      // Metric cards
      document.getElementById("metric-score").textContent = `${currentScore.toFixed(1)} / 20`;
      document.getElementById("metric-score-sub").textContent =
        currentScore >= 10 ? "active in pool" : "monitoring (< 10)";

      document.getElementById("metric-offset").textContent =
        medOffset !== null ? `${medOffset.toFixed(2)} ms` : "—";

      const healthyMonitors = activeMonitors.filter((m) => typeof m.score === "number" && m.score >= 10).length;
      document.getElementById("metric-monitors").textContent = activeMonitors.length
        ? `${healthyMonitors} / ${activeMonitors.length}`
        : "—";
      document.getElementById("metric-rtt-sub").textContent =
        medRtt !== null ? `${medRtt.toFixed(1)} ms median RTT` : "active monitors";

      document.getElementById("metric-reach").textContent =
        reachPct !== null ? `${reachPct.toFixed(reachPct === 100 ? 0 : 1)}%` : "—";
      document.getElementById("metric-reach-sub").textContent = stepChecks.length
        ? `last ${stepChecks.length} checks`
        : "recent checks";

      // Chart
      const chartTitle = document.getElementById("chart-title");
      const chartMeta = document.getElementById("chart-meta");
      if (combinedHistory.length >= 2) {
        const hours = Math.max(
          1,
          Math.round((combinedHistory[combinedHistory.length - 1].ts - combinedHistory[0].ts) / 3600),
        );
        chartTitle.textContent = `Score history (last ${hours}h)`;
      }
      const latestMs = scoreMonitor?.ts
        ? Date.parse(scoreMonitor.ts)
        : combinedHistory.length
          ? combinedHistory[combinedHistory.length - 1].ts * 1000
          : Date.now();
      chartMeta.textContent = `Updated ${formatRelative(latestMs)} · dashed line = active threshold (10)`;
      renderChart(document.getElementById("score-chart"), combinedHistory);

      // Active monitors table
      const tbody = document.getElementById("monitors-body");
      tbody.textContent = "";
      for (const m of activeMonitors) {
        const tr = document.createElement("tr");
        const cells = [
          m.name || `#${m.id}`,
          typeof m.score === "number" ? m.score.toFixed(1) : "—",
          typeof m.avg_rtt === "number" ? `${m.avg_rtt.toFixed(1)} ms` : "—",
          formatSignedMs(lastOffsetByMonitor.get(m.id)),
          m.ts ? formatRelative(Date.parse(m.ts)) : "—",
        ];
        for (const text of cells) {
          const td = document.createElement("td");
          td.textContent = text;
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }

      messageEl.hidden = true;
      contentEl.hidden = false;
      statusEl.dataset.state = "ready";
    } catch {
      clearTimeout(timeout);
      showUnavailable();
    }
  }

  init();
})();
