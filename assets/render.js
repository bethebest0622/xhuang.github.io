"use strict";

const byId = (id) => document.getElementById(id);

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function safeUrl(value) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value, document.baseURI);
    const allowedProtocols = ["https:", "http:", "mailto:"];
    const isLocalFile = url.protocol === "file:" &&
      document.location.protocol === "file:" && !/^[a-z][a-z\d+.-]*:/i.test(value.trim());
    return allowedProtocols.includes(url.protocol) || isLocalFile ? url.href : null;
  } catch {
    return null;
  }
}

function link(label, url, className) {
  const node = element("a", className, label);
  node.href = url;
  return node;
}

function appendLinks(container, links = []) {
  for (const item of links) {
    const url = safeUrl(item.url);
    if (item.label && url) container.append(link(item.label, url));
  }
  container.hidden = !container.childElementCount;
}

function fill(id, value) {
  const node = byId(id);
  node.textContent = value || "";
  node.hidden = !value;
}

function renderIntro(profile) {
  const name = profile.name || "个人主页";
  document.title = profile.name ? name + " · 个人主页" : name;
  fill("name", name);
  fill("site-name", name);
  fill("footer-name", name);
  fill("affiliation", profile.affiliation);
  fill("role", profile.role);
  for (const paragraph of profile.bio || []) {
    if (paragraph) byId("biography").append(element("p", "", paragraph));
  }

  const contacts = [];
  if (profile.email?.trim()) contacts.push({ label: "邮箱", url: "mailto:" + profile.email.trim() });
  contacts.push({ label: "简历", url: profile.cv }, ...(profile.links || []));
  appendLinks(byId("profile-links"), contacts);

  const photoUrl = safeUrl(profile.photo);
  if (photoUrl) {
    const image = element("img");
    image.alt = name + "的照片";
    image.addEventListener("load", () => {
      byId("portrait-placeholder").hidden = true;
      byId("portrait").append(image);
    });
    image.src = photoUrl;
  }
}

function section(id, title, content) {
  if (!content) return;
  const panel = element("section", "section");
  const heading = element("h2", "", title);
  heading.id = id + "-title";
  panel.id = id;
  panel.setAttribute("aria-labelledby", heading.id);
  panel.append(heading, content);
  byId("sections").append(panel);
  byId("navigation").append(link(title, "#" + id));
}

function researchContent(research = {}) {
  const topics = (research.topics || []).filter(Boolean);
  if (!research.description && !topics.length) return null;
  const content = element("div", "research");
  if (research.description) content.append(element("p", "", research.description));
  if (topics.length) {
    const list = element("ul", "topics");
    for (const topic of topics) list.append(element("li", "", topic));
    content.append(list);
  }
  return content;
}

function listContent(items, requiredField, renderItem) {
  const list = element("ul", "entries");
  for (const item of items || []) {
    if (item[requiredField]) list.append(renderItem(item));
  }
  return list.childElementCount ? list : null;
}

function datedItem(date, content) {
  const row = element("li", "dated-entry");
  row.append(element("span", "entry-date", date), content);
  return row;
}

function newsItem(item) {
  const url = safeUrl(item.url);
  const content = url ? link(item.text, url, "news-link") : element("p", "", item.text);
  return datedItem(item.date, content);
}

function entryDetails(title, details, links) {
  const content = element("div", "entry-details");
  content.append(element("h3", "", title));
  for (const detail of details) {
    if (detail) content.append(element("p", "", detail));
  }
  const actions = element("div", "entry-links");
  appendLinks(actions, links);
  if (!actions.hidden) content.append(actions);
  return content;
}

function workItem(item, details) {
  const row = element("li", "work-entry");
  row.append(entryDetails(item.title, details, item.links));
  return row;
}

function render(profile) {
  renderIntro(profile);
  byId("navigation").append(link("简介", "#about"));
  section("research", "研究方向", researchContent(profile.research));
  section("news", "近期动态", listContent(profile.news, "text", newsItem));
  section("publications", "论文发表", listContent(profile.publications, "title",
    (item) => workItem(item, [item.authors, item.venue])));
  section("projects", "项目", listContent(profile.projects, "title",
    (item) => workItem(item, [item.description])));
  section("experience", "经历", listContent(profile.experience, "title",
    (item) => datedItem(item.date, entryDetails(item.title, [item.organization, item.description]))));
}

if (window.homepage) {
  render(window.homepage);
} else {
  byId("load-error").hidden = false;
}
