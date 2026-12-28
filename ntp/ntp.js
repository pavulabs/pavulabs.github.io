const menu = document.querySelector(".menu-button");
const navigation = document.getElementById("primary-navigation");
document.getElementById("year").textContent = new Date().getFullYear();

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
  if (open) navigation.querySelector("a").focus();
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(!navigation.classList.contains("is-open")));
document.addEventListener("click", (event) => {
  if (navigation.classList.contains("is-open") && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia("(min-width: 651px)").addEventListener("change", () => setMenu(false));

// Without JavaScript all four examples remain visible with their original headings.
const tablist = document.querySelector(".config-tabs");
const panels = [...document.querySelectorAll(".config-panel")];
const tabs = panels.map((panel, index) => {
  const heading = panel.querySelector("h3");
  const tab = document.createElement("button");
  tab.type = "button";
  tab.id = panel.id + "-tab";
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  tab.append(...heading.childNodes);
  heading.remove();
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;
  tab.addEventListener("click", () => selectTab(index));
  tablist.append(tab);
  return tab;
});

function selectTab(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
}

tablist.addEventListener("keydown", (event) => {
  const index = tabs.indexOf(event.target);
  const next = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  if (tabs[2].offsetTop !== tabs[0].offsetTop) {
    next.ArrowDown = next.ArrowUp = (index + 2) % tabs.length;
  }
  if (!Object.hasOwn(next, event.key)) return;
  event.preventDefault();
  selectTab(next[event.key]);
  tabs[next[event.key]].focus();
});
selectTab(0);
tablist.hidden = false;

const template = document.getElementById("copy-button");
const status = document.querySelector('[role="status"]');
document.querySelectorAll(".snippet").forEach((snippet) => {
  const button = template.content.firstElementChild.cloneNode(true);
  button.dataset.copy = snippet.querySelector("code").id;
  snippet.append(button);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  const source = document.getElementById(button.dataset.copy);
  const label = button.querySelector("span");
  const original = label.textContent;
  let timer;
  button.hidden = false;
  button.setAttribute("aria-describedby", source.id);
  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent);
      label.textContent = "Copied";
    } catch {
      source.scrollIntoView({ block: "nearest" });
      window.getSelection().selectAllChildren(source);
      label.textContent = "Copy manually";
    }
    status.textContent = label.textContent;
    timer = setTimeout(() => {
      label.textContent = original;
      status.textContent = "";
    }, 2000);
  });
});
