(() => {
  const script = [
    {
      role: "system",
      text: "展示模式 · 剧本演示（不连接真实 Agent / API）",
      delay: 200,
    },
    {
      role: "user",
      text: "主题：开学第一课·新生见面，了解高中\n年级：高一\n课时：1",
      delay: 600,
    },
    {
      role: "agent",
      text: "已收到任务。先核对主题与年级，再检索近半年公众号/小红书高赞课例（≥50 赞）。",
      delay: 900,
    },
    {
      role: "agent",
      text: "检索中…筛选标题像「课程/课件/教案」的案例，目标约 10 篇，宁少勿滥。",
      delay: 1100,
    },
    {
      role: "agent",
      text: "已学习 8 篇合格案例：提炼共识知识点 + 通性逻辑（破冰→导入→体验→方法→升华）。正在生成原创框架…",
      delay: 1300,
    },
    {
      role: "agent",
      text: "质检结果：通过\n- 有体验活动\n- 环节可用「因为…所以…」贯通\n- 有方法训练，非纯科普\n- 语言可直接上课\n\n请确认。确认无误请回复：OK",
      delay: 1400,
    },
    {
      role: "user",
      text: "OK",
      delay: 700,
    },
    {
      role: "agent",
      text: "已写入飞书文档（展示样例）。\n标题：开学第一课·新生见面，了解高中 高一",
      delay: 1000,
      link: {
        href: "./demo/sample-doc.html",
        label: "打开样例文档（静态预览）",
      },
    },
  ];

  const body = document.getElementById("chatBody");
  const replayBtn = document.getElementById("replayDemo");
  const startBtns = document.querySelectorAll("[data-start-demo]");
  const statusEl = document.getElementById("demoStatus");

  let running = false;
  let timers = [];

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function addBubble(item) {
    const el = document.createElement("div");
    el.className = `bubble ${item.role}`;
    el.textContent = item.text;
    if (item.link) {
      el.appendChild(document.createElement("br"));
      el.appendChild(document.createElement("br"));
      const a = document.createElement("a");
      a.className = "doc-link";
      a.href = item.link.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = item.link.label;
      el.appendChild(a);
    }
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function showTyping() {
    const el = document.createElement("div");
    el.className = "bubble agent";
    el.id = "typingBubble";
    el.innerHTML = '<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>';
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }

  function hideTyping() {
    const el = document.getElementById("typingBubble");
    if (el) el.remove();
  }

  function play() {
    if (running) return;
    running = true;
    clearTimers();
    body.innerHTML = "";
    setStatus("演示进行中…");

    let t = 0;
    script.forEach((item, idx) => {
      t += item.delay;
      const id = setTimeout(() => {
        if (item.role === "agent") {
          hideTyping();
        }
        addBubble(item);
        if (idx < script.length - 1 && script[idx + 1].role === "agent") {
          const tip = setTimeout(showTyping, 180);
          timers.push(tip);
        }
        if (idx === script.length - 1) {
          running = false;
          setStatus("演示结束 · 可重播或查看样例文档");
        }
      }, t);
      timers.push(id);
    });
  }

  replayBtn?.addEventListener("click", play);
  startBtns.forEach((btn) => btn.addEventListener("click", play));

  // Auto-start once in view
  const demoSection = document.getElementById("demo");
  if (demoSection && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(demoSection);
  } else {
    play();
  }
})();
